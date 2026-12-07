#!/usr/bin/env python3
from datetime import date, datetime, timezone
from io import BytesIO
from pathlib import Path
import sys
import types
import unittest
from unittest.mock import patch


sys.modules.setdefault("yfinance", types.SimpleNamespace())
sys.path.insert(0, str(Path(__file__).resolve().parent))

import update_prices


class PriceEntryTests(unittest.TestCase):
    def test_fetch_uses_unadjusted_closes_matching_report_anchor(self):
        class EmptyHistory:
            empty = True

        class FakeTicker:
            fast_info = {"currency": "USD"}

            def history(self, **kwargs):
                self.history_kwargs = kwargs
                return EmptyHistory()

        ticker = FakeTicker()
        with patch.object(update_prices.yf, "Ticker", return_value=ticker, create=True):
            update_prices.fetch_quotes("STX", date(2026, 9, 22), date(2026, 9, 23))

        self.assertIs(ticker.history_kwargs["auto_adjust"], False)

    def test_builds_ok_entry_from_exact_report_anchor_date(self):
        report = {
            "id": "nebius-2026",
            "priceSymbol": "NBIS",
            "priceAsOf": "2026-07-01",
        }
        quotes = [
            update_prices.PriceQuote(date=date(2026, 6, 30), close=200.0),
            update_prices.PriceQuote(date=date(2026, 7, 1), close=240.0),
            update_prices.PriceQuote(date=date(2026, 7, 2), close=250.0),
            update_prices.PriceQuote(date=date(2026, 7, 3), close=260.0),
        ]

        entry = update_prices.build_ok_entry(report, quotes, date(2026, 7, 3), "USD")

        self.assertEqual(entry["status"], "ok")
        self.assertEqual(entry["baseDate"], "2026-07-01")
        self.assertEqual(entry["lastDate"], "2026-07-03")
        self.assertEqual(entry["changePct"], 8.3)

    def test_missing_anchor_bar_does_not_fall_back_to_prior_close(self):
        report = {"id": "seagate-2026", "priceSymbol": "STX", "priceAsOf": "2026-09-22"}
        quotes = [
            update_prices.PriceQuote(date=date(2026, 9, 21), close=877.33),
            update_prices.PriceQuote(date=date(2026, 9, 23), close=923.86),
        ]

        with self.assertRaisesRegex(update_prices.PriceDataUnavailable, "no close on anchor date"):
            update_prices.build_ok_entry(report, quotes, date(2026, 9, 23), "USD")

    def test_missing_anchor_does_not_carry_forward_wrong_previous_base(self):
        report = {"id": "seagate-2026", "priceSymbol": "STX", "priceAsOf": "2026-09-22"}
        previous = {"seagate-2026": {
            "reportId": "seagate-2026", "symbol": "STX", "status": "ok",
            "baseDate": "2026-09-21", "basePrice": 877.33,
            "lastDate": "2026-09-23", "lastClose": 923.86, "changePct": 5.3,
        }}
        quotes = [
            update_prices.PriceQuote(date=date(2026, 9, 21), close=877.33),
            update_prices.PriceQuote(date=date(2026, 9, 23), close=923.86),
        ]

        with patch.object(update_prices, "fetch_quotes", return_value=(quotes, "USD", [])), \
             patch.object(update_prices, "fetch_nasdaq_anchor_quote", side_effect=update_prices.PriceDataUnavailable("no Nasdaq close")):
            entries, failures = update_prices.build_price_entries(
                [report], datetime(2026, 9, 24, 0, 0, tzinfo=timezone.utc), previous
            )

        self.assertEqual(failures, 1)
        self.assertEqual(entries[0]["status"], "missing")
        self.assertNotIn("baseDate", entries[0])

    def test_early_split_adjustment_carries_forward_only_affected_symbol(self):
        report = {
            "id": "sandisk-2026", "priceSymbol": "SNDK", "priceAsOf": "2026-08-17",
            "stanceHistory": [{"date": "2026-08-18", "priceAsOf": "2026-08-17", "price": 1786.85}],
        }
        other = {"id": "other", "priceSymbol": "OTHER", "priceAsOf": "2026-08-17"}
        base_day = date(2026, 8, 17)
        raw_quotes = [
            update_prices.PriceQuote(base_day, 1786.85),
            update_prices.PriceQuote(date(2026, 10, 29), 977.69),
            update_prices.PriceQuote(date(2026, 11, 18), 776.22),
        ]
        prior = update_prices.build_ok_entry(report, raw_quotes, date(2026, 11, 19), "USD")
        other_prior = update_prices.build_ok_entry(
            other, [update_prices.PriceQuote(base_day, 100)], date(2026, 11, 19), "USD",
        )
        quotes = [
            update_prices.PriceQuote(base_day, 223.3562469482422),
            update_prices.PriceQuote(date(2026, 10, 29), 122.21125),
            update_prices.PriceQuote(date(2026, 11, 18), 97.0275),
            update_prices.PriceQuote(date(2026, 11, 19), 94.395),
        ]
        other_quotes = [update_prices.PriceQuote(base_day, 100),
                        update_prices.PriceQuote(date(2026, 11, 19), 110)]
        observed_at = datetime(2026, 11, 20, 2, 55, tzinfo=timezone.utc)
        with patch.object(update_prices, "fetch_quotes", side_effect=[(quotes, "USD", []), (other_quotes, "USD", [])]):
            entries, failures = update_prices.build_price_entries(
                [report, other], observed_at, {report["id"]: prior, other["id"]: other_prior},
            )

        self.assertEqual(failures, 1)
        self.assertEqual(entries[0], {**prior, "status": "carried-forward", "attemptedAt": "2026-11-20"})
        self.assertFalse(update_prices.entry_is_stale(entries[0]))
        self.assertEqual(entries[1]["lastDate"], "2026-11-19")
        self.assertEqual(entries[1]["lastClose"], 110)

        split_events = [{"date": "2026-11-20", "ratio": 8.0}]
        split_day_quotes = [*quotes, update_prices.PriceQuote(date(2026, 11, 20), 79.24)]
        with patch.object(update_prices, "fetch_quotes", return_value=(split_day_quotes, "USD", split_events)):
            entries, failures = update_prices.build_price_entries(
                [report], datetime(2026, 11, 20, 22, tzinfo=timezone.utc), {report["id"]: entries[0]},
            )

        self.assertEqual(failures, 0)
        self.assertEqual(entries[0]["status"], "ok")
        self.assertEqual(entries[0]["baseDate"], prior["baseDate"])
        self.assertEqual(entries[0]["basePrice"], 223.3562)
        self.assertEqual(entries[0]["lastClose"], 79.24)
        self.assertEqual(entries[0]["splitEvents"], split_events)

    def test_base_price_guard_allows_exactly_one_percent_and_new_anchor_dates(self):
        report = {"id": "sample", "priceSymbol": "TEST", "priceAsOf": "2026-08-17"}
        events = [{"date": "2026-09-01", "ratio": 2.0}]
        prior = update_prices.build_ok_entry(
            report, [update_prices.PriceQuote(date(2026, 8, 17), 100.01)],
            date(2026, 9, 1), "USD", split_events=events,
        )
        observed_at = datetime(2026, 9, 2, 22, tzinfo=timezone.utc)
        for anchor, close, expected_failures in (
            (date(2026, 8, 17), 101.0101, 0),  # Exactly +1%.
            (date(2026, 8, 17), 99.0099, 0),  # Exactly -1%.
            (date(2026, 8, 17), 101.0102, 1),
            (date(2026, 8, 18), 140, 0),
        ):
            with self.subTest(anchor=anchor, close=close):
                quotes = [update_prices.PriceQuote(anchor, close)]
                with patch.object(update_prices, "fetch_quotes", return_value=(quotes, "USD", events)):
                    entries, failures = update_prices.build_price_entries(
                        [{**report, "priceAsOf": anchor.isoformat()}], observed_at, {report["id"]: prior},
                    )
                self.assertEqual(failures, expected_failures)
                self.assertEqual(entries[0]["basePrice"], prior["basePrice"] if expected_failures else close)

    def test_nasdaq_fallback_recovers_exact_missing_anchor(self):
        report = {"id": "seagate-2026", "priceSymbol": "STX", "priceAsOf": "2026-09-22"}
        quotes = [
            update_prices.PriceQuote(date=date(2026, 9, 21), close=877.33),
            update_prices.PriceQuote(date=date(2026, 9, 23), close=923.86),
        ]
        with patch.object(update_prices, "fetch_quotes", return_value=(quotes, "USD", [])), \
             patch.object(update_prices, "fetch_nasdaq_anchor_quote", return_value=update_prices.PriceQuote(date(2026, 9, 22), 919.84)):
            entries, failures = update_prices.build_price_entries(
                [report], datetime(2026, 9, 24, 0, 0, tzinfo=timezone.utc), {}
            )

        self.assertEqual(failures, 0)
        self.assertEqual(entries[0]["baseDate"], "2026-09-22")
        self.assertEqual(entries[0]["changePct"], 0.4)

    def test_nasdaq_anchor_response_checks_symbol_and_date(self):
        payload = b'{"status":{"rCode":200},"data":{"symbol":"STX","tradesTable":{"rows":[{"date":"09/22/2026","close":"$919.84"}]}}}'
        with patch.object(update_prices, "urlopen", return_value=BytesIO(payload)) as opener:
            quote = update_prices.fetch_nasdaq_anchor_quote("STX", date(2026, 9, 22))
        self.assertEqual(quote.close, 919.84)
        self.assertIn("fromdate=2026-09-22", opener.call_args.args[0].full_url)

    def test_carried_forward_entry_updates_attempt_date_only(self):
        previous = {
            "reportId": "nebius-2026",
            "symbol": "NBIS",
            "status": "ok",
            "attemptedAt": "2026-07-01",
            "baseDate": "2026-06-30",
            "basePrice": 200.0,
            "lastDate": "2026-07-01",
            "lastClose": 210.0,
            "changePct": 5.0,
            "currency": "USD",
        }

        entry = update_prices.build_failure_entry("nebius-2026", "NBIS", date(2026, 7, 3), previous)

        self.assertEqual(entry["status"], "carried-forward")
        self.assertEqual(entry["attemptedAt"], "2026-07-03")
        self.assertEqual(entry["lastDate"], "2026-07-01")
        self.assertEqual(entry["changePct"], 5.0)

    def test_marks_a_fetched_older_close_as_carried_forward(self):
        report = {
            "id": "sk-hynix-2026",
            "priceSymbol": "000660.KS",
            "priceAsOf": "2026-08-28",
        }
        quotes = [update_prices.PriceQuote(date=date(2026, 8, 28), close=1_653_000.0)]

        entry = update_prices.build_ok_entry(
            report,
            quotes,
            date(2026, 8, 31),
            "KRW",
            fresh_through=date(2026, 8, 31),
        )

        self.assertEqual(entry["status"], "carried-forward")
        self.assertEqual(entry["attemptedAt"], "2026-08-31")
        self.assertEqual(entry["lastDate"], "2026-08-28")

    def test_entry_is_stale_when_last_close_lags_attempt_by_more_than_limit(self):
        entry = {
            "reportId": "nebius-2026",
            "symbol": "NBIS",
            "status": "carried-forward",
            "attemptedAt": "2026-07-20",
            "lastDate": "2026-07-09",
        }

        self.assertTrue(update_prices.entry_is_stale(entry, max_age_days=10))


class CompletedSessionTests(unittest.TestCase):
    def setUp(self):
        self.quotes = [
            update_prices.PriceQuote(date=date(2026, 8, 27), close=100.0),
            update_prices.PriceQuote(date=date(2026, 8, 28), close=110.0),
        ]

    def test_delayed_run_drops_in_progress_korean_bar(self):
        observed_at = datetime(2026, 8, 28, 0, 56, tzinfo=timezone.utc)

        completed = update_prices.completed_quotes("000660.KS", self.quotes, observed_at)

        self.assertEqual([quote.date for quote in completed], [date(2026, 8, 27)])

    def test_same_utc_time_keeps_completed_us_session(self):
        observed_at = datetime(2026, 8, 28, 0, 56, tzinfo=timezone.utc)

        completed = update_prices.completed_quotes("CRM", self.quotes, observed_at)

        self.assertEqual([quote.date for quote in completed], [date(2026, 8, 27)])

    def test_asian_bar_is_kept_after_local_close(self):
        observed_at = datetime(2026, 8, 28, 7, 0, tzinfo=timezone.utc)

        completed = update_prices.completed_quotes("285A.T", self.quotes, observed_at)

        self.assertEqual([quote.date for quote in completed], [date(2026, 8, 27), date(2026, 8, 28)])

    def test_naive_observation_time_fails_closed(self):
        with self.assertRaisesRegex(update_prices.PriceDataUnavailable, "timezone-aware"):
            update_prices.completed_quotes("CRM", self.quotes, datetime(2026, 8, 28, 0, 56))

    def test_expected_fresh_day_uses_each_markets_local_close(self):
        observed_at = datetime(2026, 8, 31, 22, 0, tzinfo=timezone.utc)

        self.assertEqual(
            update_prices.latest_completed_calendar_day("CRM", observed_at),
            date(2026, 8, 31),
        )
        self.assertEqual(
            update_prices.latest_completed_calendar_day("000660.KS", observed_at),
            date(2026, 8, 31),
        )

    def test_expected_fresh_day_stays_on_prior_day_before_asian_close(self):
        observed_at = datetime(2026, 9, 1, 2, 0, tzinfo=timezone.utc)

        self.assertEqual(
            update_prices.latest_completed_calendar_day("000660.KS", observed_at),
            date(2026, 8, 31),
        )

    def test_entry_is_stale_when_price_status_is_missing(self):
        entry = {
            "reportId": "nebius-2026",
            "symbol": "BAD",
            "status": "missing",
            "attemptedAt": "2026-07-03",
        }

        self.assertTrue(update_prices.entry_is_stale(entry, max_age_days=10))


class PricedReportsTests(unittest.TestCase):
    """The ledger predicate: current AND priceSymbol AND priceAsOf."""

    def test_selects_chain_benchmark_and_non_chain_alike(self):
        chain = {"id": "nvidia-2026", "chainLayer": "compute", "priceSymbol": "NVDA", "priceAsOf": "2026-07-30"}
        benchmark = {"id": "smh-2026", "benchmark": True, "priceSymbol": "SMH", "priceAsOf": "2026-07-02"}
        # A plain non-chain report now qualifies; under the old
        # "(chainLayer OR benchmark)" rule it was silently excluded.
        non_chain = {"id": "netflix-2026", "priceSymbol": "NFLX", "priceAsOf": "2026-06-25"}

        selected = update_prices.priced_reports([chain, benchmark, non_chain])

        self.assertEqual([r["id"] for r in selected], ["nvidia-2026", "smh-2026", "netflix-2026"])

    def test_excludes_report_with_symbol_but_no_anchor(self):
        # build_ok_entry anchors basePrice to the last close on or before
        # priceAsOf, so a report without one can only produce a failure entry.
        report = {"id": "coinbase-2026", "priceSymbol": "COIN"}

        self.assertEqual(update_prices.priced_reports([report]), [])

    def test_excludes_report_with_anchor_but_no_symbol(self):
        report = {"id": "no-symbol-2026", "priceAsOf": "2026-07-30"}

        self.assertEqual(update_prices.priced_reports([report]), [])

    def test_excludes_blank_symbol_and_blank_anchor(self):
        blank_symbol = {"id": "blank-symbol", "priceSymbol": "   ", "priceAsOf": "2026-07-30"}
        blank_anchor = {"id": "blank-anchor", "priceSymbol": "ABC", "priceAsOf": "  "}

        self.assertEqual(update_prices.priced_reports([blank_symbol, blank_anchor]), [])

    def test_excludes_superseded_report(self):
        report = {
            "id": "old-2025",
            "isCurrent": False,
            "chainLayer": "compute",
            "priceSymbol": "OLD",
            "priceAsOf": "2025-07-30",
        }

        self.assertEqual(update_prices.priced_reports([report]), [])


if __name__ == "__main__":
    unittest.main()
