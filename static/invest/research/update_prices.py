#!/usr/bin/env python3
# /// script
# requires-python = ">=3.11"
# dependencies = ["yfinance"]
# ///
# ─── How to run ───
# python3 static/invest/research/update_prices.py

from __future__ import annotations

import json
import math
import sys
from urllib.parse import quote, urlencode
from urllib.request import Request, urlopen
from dataclasses import dataclass
from datetime import date, datetime, time, timedelta, timezone
from decimal import Decimal
from pathlib import Path
from typing import Final, Union
from zoneinfo import ZoneInfo

import yfinance as yf

from price_basis import split_adjusted_price, stance_price_date


Json = Union[None, bool, int, float, str, list["Json"], dict[str, "Json"]]
PriceEntry = dict[str, Json]
Report = dict[str, Json]

ROOT: Final = Path(__file__).resolve().parent
REPORTS_JSON: Final = ROOT / "data" / "reports.json"
PRICES_JSON: Final = ROOT / "data" / "prices.json"
MAX_CARRIED_FORWARD_DAYS: Final = 10
PRICE_FIELDS: Final = (
    "baseDate",
    "basePrice",
    "lastDate",
    "lastClose",
    "changePct",
    "currency",
    "splitEvents",
    "priceBasisDate",
)


@dataclass(frozen=True, slots=True)
class PriceQuote:
    date: date
    close: float


@dataclass(frozen=True, slots=True)
class MarketSession:
    timezone_name: str
    regular_close: time


MARKET_SESSIONS: Final = {
    ".KS": MarketSession("Asia/Seoul", time(15, 30)),
    ".T": MarketSession("Asia/Tokyo", time(15, 30)),
    ".SS": MarketSession("Asia/Shanghai", time(15, 0)),
    ".SZ": MarketSession("Asia/Shanghai", time(15, 0)),
    ".HK": MarketSession("Asia/Hong_Kong", time(16, 0)),
}
DEFAULT_MARKET_SESSION: Final = MarketSession("America/New_York", time(16, 0))


class PriceDataUnavailable(Exception):
    pass


def fail(message: str) -> None:
    print(f"FAIL: {message}")
    sys.exit(1)


def iso_day(day: date) -> str:
    return day.isoformat()


def parse_day(value: Json, label: str) -> date:
    if not isinstance(value, str):
        raise PriceDataUnavailable(f"{label} is not a date string")
    return datetime.strptime(value, "%Y-%m-%d").date()


def finite_float(value: Json) -> float | None:
    if not isinstance(value, (int, float)):
        return None
    number = float(value)
    return number if math.isfinite(number) else None


def load_json(path: Path) -> Json:
    with path.open("r", encoding="utf-8") as file:
        return json.load(file)


def save_json(path: Path, data: Json) -> bool:
    serialized = json.dumps(data, ensure_ascii=False, indent=2, allow_nan=False) + "\n"
    if path.exists() and path.read_text(encoding="utf-8") == serialized:
        return False
    path.write_text(serialized, encoding="utf-8")
    return True


def load_reports() -> list[Report]:
    data = load_json(REPORTS_JSON)
    if not isinstance(data, list):
        fail("reports.json must be an array")
    reports: list[Report] = []
    for item in data:
        if isinstance(item, dict):
            reports.append(item)
    return reports


def priced_reports(reports: list[Report]) -> list[Report]:
    # Every current report that declares both a tradable symbol and a valuation
    # anchor. Predicate: current AND priceSymbol AND priceAsOf.
    #
    # This supersedes the older "(chainLayer OR benchmark) AND current AND
    # priceSymbol" rule, which silently excluded every non-chain report — the
    # Netflix/Coinbase/PayPal/Airbnb/Spotify group had no ledger entry and
    # therefore no automatic drift alert against its own anchor. Chain nodes and
    # the benchmark sleeve (SMH, spec §4.1a) still qualify unchanged, since they
    # all carry priceSymbol and priceAsOf.
    #
    # priceAsOf is required, not optional: build_ok_entry() anchors basePrice to
    # that exact completed session, so a report without one can only ever
    # produce a failure entry. Reports whose stated anchor is an intraday mark
    # rather than a close must fix the anchor before they belong here.
    selected: list[Report] = []
    for report in reports:
        symbol = report.get("priceSymbol")
        anchor = report.get("priceAsOf")
        if (
            report.get("isCurrent") is not False
            and isinstance(symbol, str)
            and symbol.strip()
            and isinstance(anchor, str)
            and anchor.strip()
        ):
            selected.append(report)
    return selected


def load_previous_entries(path: Path = PRICES_JSON) -> dict[str, PriceEntry]:
    if not path.exists():
        return {}
    data = load_json(path)
    if not isinstance(data, dict):
        return {}
    entries = data.get("entries")
    if not isinstance(entries, list):
        return {}
    previous: dict[str, PriceEntry] = {}
    for entry in entries:
        if not isinstance(entry, dict):
            continue
        report_id = entry.get("reportId")
        if isinstance(report_id, str):
            previous[report_id] = entry
    return previous


def report_string(report: Report, field: str) -> str:
    value = report.get(field)
    if not isinstance(value, str) or not value.strip():
        raise PriceDataUnavailable(f"{report.get('id', '<unknown>')} missing {field}")
    return value


def build_ok_entry(
    report: Report,
    quotes: list[PriceQuote],
    attempted_at: date,
    currency: str | None,
    fresh_through: date | None = None,
    split_events: list[dict] | None = None,
) -> PriceEntry:
    report_id = report_string(report, "id")
    symbol = report_string(report, "priceSymbol")
    price_as_of = parse_day(report.get("priceAsOf"), f"{report_id}.priceAsOf")
    base_quotes = [quote for quote in quotes if quote.date == price_as_of]
    if not base_quotes:
        raise PriceDataUnavailable(f"{symbol}: no close on anchor date {price_as_of}")
    if not quotes:
        raise PriceDataUnavailable(f"{symbol}: no usable closes")

    # Yahoo Close is split-adjusted even with auto_adjust=False. A partially
    # adjusted response must not turn a corporate action into a market crash.
    ordered = sorted(quotes, key=lambda quote: quote.date)
    for before, after in zip(ordered, ordered[1:]):
        ratio = after.close / before.close
        if ratio < 0.5 or ratio > 2.0:
            raise PriceDataUnavailable("discontinuous close series requires source review")
    events = split_events or []
    for historical in report.get("stanceHistory") or []:
        anchor = stance_price_date(historical)
        if events and any(e["date"] > anchor for e in events):
            expected = split_adjusted_price(historical["price"], anchor, events, iso_day(attempted_at))
            observed = [q.close for q in quotes if iso_day(q.date) == anchor]
            # Only exact-session comparisons; historical weekend seeds need no
            # invented close. Material disagreement fails closed, never divides
            # the provider's quote a second time.
            if observed and abs(observed[0] / expected - 1) > 0.01:
                raise PriceDataUnavailable("split basis disagrees with recorded stance anchor")

    base = max(base_quotes, key=lambda quote: quote.date)
    latest = max(quotes, key=lambda quote: quote.date)
    change_pct = round((latest.close - base.close) / base.close * 100, 1)
    status = "ok" if latest.date == attempted_at == (fresh_through or attempted_at) else "carried-forward"
    entry: PriceEntry = {
        "reportId": report_id,
        "symbol": symbol,
        "status": status,
        "attemptedAt": iso_day(attempted_at),
        "baseDate": iso_day(base.date),
        "basePrice": round(base.close, 4),
        "lastDate": iso_day(latest.date),
        "lastClose": round(latest.close, 4),
        "changePct": change_pct,
    }
    if events:
        entry["splitEvents"] = events
        entry["priceBasisDate"] = iso_day(attempted_at)
    if currency:
        entry["currency"] = currency
    return entry


def previous_has_price_fields(previous: PriceEntry) -> bool:
    return all(field in previous for field in PRICE_FIELDS if field not in {"currency", "splitEvents", "priceBasisDate"})


def build_failure_entry(
    report_id: str,
    symbol: str,
    attempted_at: date,
    previous: PriceEntry | None,
) -> PriceEntry:
    if previous and previous_has_price_fields(previous):
        entry: PriceEntry = {
            "reportId": report_id,
            "symbol": symbol,
            "status": "carried-forward",
            "attemptedAt": iso_day(attempted_at),
        }
        for field in PRICE_FIELDS:
            if field in previous:
                entry[field] = previous[field]
        return entry

    return {
        "reportId": report_id,
        "symbol": symbol,
        "status": "missing",
        "attemptedAt": iso_day(attempted_at),
    }


def entry_is_stale(entry: PriceEntry, max_age_days: int = MAX_CARRIED_FORWARD_DAYS) -> bool:
    if entry.get("status") == "missing":
        return True
    try:
        last_date = parse_day(entry.get("lastDate"), "lastDate")
        attempted_at = parse_day(entry.get("attemptedAt"), "attemptedAt")
    except PriceDataUnavailable:
        return False
    return (attempted_at - last_date).days > max_age_days


def normalize_quote(index_value: Json, close_value: Json) -> PriceQuote | None:
    close = finite_float(close_value)
    if close is None or close <= 0:
        return None
    if hasattr(index_value, "date"):
        quote_date = index_value.date()
    else:
        quote_date = parse_day(str(index_value)[:10], "quote.date")
    return PriceQuote(date=quote_date, close=close)


def market_session(symbol: str) -> MarketSession:
    for suffix, session in MARKET_SESSIONS.items():
        if symbol.endswith(suffix):
            return session
    return DEFAULT_MARKET_SESSION


def latest_completed_calendar_day(symbol: str, observed_at: datetime) -> date:
    """Return the local calendar day whose regular close should be available.

    This is intentionally conservative around weekends and exchange holidays: if
    a feed still returns an older session, the row is carried-forward rather than
    presented as fresh.  It may be reclassified on the next completed session.
    """
    if observed_at.tzinfo is None or observed_at.utcoffset() is None:
        raise PriceDataUnavailable("observed_at must be timezone-aware")

    session = market_session(symbol)
    local_observation = observed_at.astimezone(ZoneInfo(session.timezone_name))
    expected_day = local_observation.date()
    local_time = local_observation.timetz().replace(tzinfo=None)
    if local_time < session.regular_close:
        expected_day -= timedelta(days=1)
    return expected_day


def completed_quotes(symbol: str, quotes: list[PriceQuote], observed_at: datetime) -> list[PriceQuote]:
    """Exclude same-day bars until that symbol's regular market has closed.

    GitHub scheduled jobs may start hours late.  A nominal 22:00 UTC workflow can
    therefore run after midnight UTC, when yfinance already exposes an in-progress
    Asian daily bar.  Comparing each bar with its local regular-session close keeps
    the ledger on completed sessions regardless of scheduler delay.
    """
    if observed_at.tzinfo is None or observed_at.utcoffset() is None:
        raise PriceDataUnavailable("observed_at must be timezone-aware")

    session = market_session(symbol)
    market_timezone = ZoneInfo(session.timezone_name)
    completed: list[PriceQuote] = []
    for quote in quotes:
        close_at = datetime.combine(quote.date, session.regular_close, tzinfo=market_timezone)
        if observed_at >= close_at:
            completed.append(quote)
    return completed


def fetch_quotes(symbol: str, start: date, end: date, *, include_splits: bool = False):
    ticker = yf.Ticker(symbol)
    history = ticker.history(
        start=iso_day(start), end=iso_day(end + timedelta(days=1)), interval="1d", auto_adjust=False, actions=True
    )
    if getattr(history, "empty", True):
        return ([], currency_from_ticker(ticker), []) if include_splits else ([], currency_from_ticker(ticker))

    quotes: list[PriceQuote] = []
    events = []
    for index_value, row in history.iterrows():
        close_value = row.get("Close")
        quote = normalize_quote(index_value, close_value)
        if quote:
            quotes.append(quote)
        split = row.get("Stock Splits", 0)
        if split != 0:
            if isinstance(split, bool) or not isinstance(split, (int, float)) or not math.isfinite(split) or split <= 0:
                raise PriceDataUnavailable("invalid split action from quote provider")
            action_day = normalize_quote(index_value, 1.0)
            if action_day is None:
                raise PriceDataUnavailable("invalid split action date")
            events.append({"date": iso_day(action_day.date), "ratio": float(split)})
    currency = currency_from_ticker(ticker)
    return (quotes, currency, events) if include_splits else (quotes, currency)


def fetch_nasdaq_anchor_quote(symbol: str, anchor: date) -> PriceQuote:
    """Recover a missing US anchor bar from Nasdaq's dated historical quote."""
    if "." in symbol:
        raise PriceDataUnavailable(f"{symbol}: Nasdaq fallback is for US symbols only")
    query = urlencode({
        "assetclass": "stocks",
        "limit": 5,
        "fromdate": iso_day(anchor),
        "todate": iso_day(anchor + timedelta(days=1)),
    })
    url = f"https://api.nasdaq.com/api/quote/{quote(symbol, safe='')}/historical?{query}"
    request = Request(url, headers={"User-Agent": "Mozilla/5.0", "Accept": "application/json"})
    with urlopen(request, timeout=10) as response:
        payload = json.load(response)
    if not isinstance(payload, dict) or payload.get("status", {}).get("rCode") != 200:
        raise PriceDataUnavailable(f"{symbol}: Nasdaq anchor lookup failed for {anchor}")
    data = payload.get("data") or {}
    if data.get("symbol") != symbol:
        raise PriceDataUnavailable(f"{symbol}: Nasdaq symbol mismatch for {anchor}")
    rows = (data.get("tradesTable") or {}).get("rows") or []
    for row in rows:
        if row.get("date") == anchor.strftime("%m/%d/%Y"):
            try:
                close = float(row["close"].replace("$", "").replace(",", ""))
            except (KeyError, TypeError, ValueError) as exc:
                raise PriceDataUnavailable(f"{symbol}: invalid Nasdaq close for {anchor}") from exc
            if math.isfinite(close) and close > 0:
                return PriceQuote(anchor, close)
    raise PriceDataUnavailable(f"{symbol}: Nasdaq has no close on anchor date {anchor}")


def currency_from_ticker(ticker) -> str | None:
    fast_info = getattr(ticker, "fast_info", None)
    if isinstance(fast_info, dict):
        currency = fast_info.get("currency")
        if isinstance(currency, str) and currency.strip():
            return currency
    info = getattr(ticker, "info", None)
    if isinstance(info, dict):
        currency = info.get("currency")
        if isinstance(currency, str) and currency.strip():
            return currency
    return None


def build_price_entries(
    reports: list[Report],
    observed_at: datetime,
    previous: dict[str, PriceEntry],
) -> tuple[list[PriceEntry], int]:
    attempted_at = observed_at.astimezone(timezone.utc).date()
    entries: list[PriceEntry] = []
    failure_count = 0
    for report in priced_reports(reports):
        report_id = report_string(report, "id")
        symbol = report_string(report, "priceSymbol")
        price_as_of = parse_day(report.get("priceAsOf"), f"{report_id}.priceAsOf")
        prior = previous.get(report_id)
        known = (prior or {}).get("splitEvents") or []
        try:
            anchors = [price_as_of] + [
                parse_day(stance_price_date(h), "stanceHistory price date")
                for h in report.get("stanceHistory") or []
            ]
            quotes, currency, events = fetch_quotes(symbol, min(anchors) - timedelta(days=10), attempted_at, include_splits=True)
            if any(event not in events for event in known):
                raise PriceDataUnavailable("previously observed split action disappeared")
            # Keep corporate actions from today's intraday row even when its
            # price is excluded: the provider already adjusts earlier closes.
            quotes = completed_quotes(symbol, quotes, observed_at)
            if not any(quote.date == price_as_of for quote in quotes):
                if events:
                    raise PriceDataUnavailable("cannot mix Nasdaq raw anchor with a split-adjusted series")
                quotes.append(fetch_nasdaq_anchor_quote(symbol, price_as_of))
            entry = build_ok_entry(
                report,
                quotes,
                attempted_at,
                currency,
                fresh_through=latest_completed_calendar_day(symbol, observed_at),
                split_events=events,
            )
            # Yahoo can restate old closes before reporting the split action.
            if prior and prior.get("baseDate") == entry["baseDate"] and not any(event not in known for event in events):
                prior_base = finite_float(prior.get("basePrice"))
                if prior_base is not None and prior_base > 0:
                    # Compare the published decimals so exactly 1% is allowed.
                    prior_price = Decimal(str(prior_base))
                    change = abs(Decimal(str(entry["basePrice"])) - prior_price)
                    if change > prior_price * Decimal("0.01"):
                        raise PriceDataUnavailable(
                            f"basePrice changed from {prior_base} to {entry['basePrice']} by more than 1% without a new split action"
                        )
            print(f"  {str(entry['status']).upper()} {symbol}: {entry['lastClose']} ({entry['lastDate']})")
        except Exception as exc:
            failure_count += 1
            if prior and prior.get("baseDate") != iso_day(price_as_of):
                prior = None
            entry = build_failure_entry(report_id, symbol, attempted_at, prior)
            print(f"  {entry['status']} {symbol}: {exc}")
        entries.append(entry)
    return entries, failure_count


def main() -> None:
    observed_at = datetime.now(timezone.utc)
    attempted_at = observed_at.date()
    reports = load_reports()
    previous = load_previous_entries()
    entries, failure_count = build_price_entries(reports, observed_at, previous)
    data: Json = {
        "generatedAt": iso_day(attempted_at),
        "entries": entries,
    }
    changed = save_json(PRICES_JSON, data)
    print(f"Saved {len(entries)} price entries to {PRICES_JSON}" if changed else "No price data changes detected")

    if failure_count > len(entries) / 2:
        fail(f"{failure_count}/{len(entries)} price fetches failed")
    stale_entries = [entry for entry in entries if entry_is_stale(entry)]
    if stale_entries:
        names = ", ".join(str(entry.get("symbol")) for entry in stale_entries)
        fail(f"missing or stale price data requires attention: {names}")


if __name__ == "__main__":
    main()
