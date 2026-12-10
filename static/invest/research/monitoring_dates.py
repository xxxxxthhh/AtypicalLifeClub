"""Calendar dates used by research monitoring windows and readings."""

from calendar import monthrange
from datetime import date


def monitoring_day(value: object) -> date | None:
    """Parse a YYYY-MM-DD calendar date."""
    if not isinstance(value, str):
        return None
    try:
        day = date.fromisoformat(value)
    except ValueError:
        return None
    return day if day.isoformat() == value else None


def monitoring_period_end(value: object) -> date | None:
    """Resolve YYYY-MM to month end and YYYY-MM-DD to the given day."""
    if not isinstance(value, str) or len(value) != 7:
        return monitoring_day(value)
    first = monitoring_day(f"{value}-01")
    if first is None:
        return None
    return first.replace(day=monthrange(first.year, first.month)[1])
