#!/usr/bin/env python3
"""v6 benchmark-config and per-report override validation (docs/research-hub-v6-plan.md §2.1).

The happy-path override+rationale case is covered by the integration run of
validate_reports.py against the real reports.json (copx-2026 / vertiv-2026); these
unit tests pin the failure modes, which exit inside the benchmark block before the
unrelated enrichment checks run.
"""
import io
import json
import sys
import tempfile
import unittest
from contextlib import redirect_stdout
from pathlib import Path


sys.path.insert(0, str(Path(__file__).resolve().parent))

import validate_reports as vr


TEST_BENCHMARKS = {
    "default": "SMH",
    "layerDefaults": {"power": "XLU", "resources": "COPX"},
    "symbols": {
        "SMH": {"name": {"zh": "半导体", "en": "Semis"}},
        "XLU": {"name": {"zh": "公用事业", "en": "Utilities"}},
        "COPX": {"name": {"zh": "铜矿", "en": "Copper"}},
    },
}

BILINGUAL = {"zh": "理由", "en": "reason"}


def expect_fail(test, fn):
    with redirect_stdout(io.StringIO()), test.assertRaises(SystemExit):
        fn()


def capture_fail(test, fn):
    output = io.StringIO()
    with redirect_stdout(output), test.assertRaises(SystemExit):
        fn()
    return output.getvalue()


class CoverageExitTests(unittest.TestCase):
    def test_optional_exit_rule_requires_both_languages(self):
        report = {"id": "legacy", "isCurrent": False}
        vr.validate_enrichment_fields(report, 0, {}, TEST_BENCHMARKS)
        report["coverageExit"] = BILINGUAL
        vr.validate_enrichment_fields(report, 0, {}, TEST_BENCHMARKS)
        for invalid in (None, "avoid", {"zh": "停产"}, {"zh": "停产", "en": " "}):
            report["coverageExit"] = invalid
            message = capture_fail(self, lambda: vr.validate_enrichment_fields(report, 0, {}, TEST_BENCHMARKS))
            self.assertIn("coverageExit", message)


class ModuleContractValidationTests(unittest.TestCase):
    def assert_contract_failure(self, heading, reason):
        with tempfile.TemporaryDirectory() as temp_dir:
            markdown_file = Path(temp_dir) / "fixture.md"
            markdown_file.write_text(
                "# Test report\n\n" + heading + "\nBody.\n",
                encoding="utf-8",
            )
            output = capture_fail(
                self,
                lambda: vr.validate_module_contract(
                    markdown_file,
                    "heading-comment-v1",
                    "report[0].markdownFiles.en",
                ),
            )

        self.assertIn("fixture.md:3", output)
        self.assertIn(reason, output)

    def test_valid_h2_markers_pass(self):
        with tempfile.TemporaryDirectory() as temp_dir:
            markdown_file = Path(temp_dir) / "fixture.md"
            markdown_file.write_text(
                "# Test report\n\n"
                "## Durable economics <!-- report-module:business -->\n"
                "Body.\n\n"
                "### Valuation vocabulary stays inherited\n"
                "Nested body.\n",
                encoding="utf-8",
            )

            vr.validate_module_contract(
                markdown_file,
                "heading-comment-v1",
                "report[0].markdownFiles.en",
            )

    def test_missing_marker_fails_with_file_and_line(self):
        self.assert_contract_failure("## Durable economics", "missing")

    def test_duplicate_marker_fails_with_file_and_line(self):
        self.assert_contract_failure(
            "## Durable economics <!-- report-module:business --> <!-- report-module:financial -->",
            "duplicate",
        )

    def test_malformed_marker_fails_with_file_and_line(self):
        self.assert_contract_failure(
            "## Durable economics <!-- report-module: business -->",
            "malformed",
        )

    def test_unknown_marker_fails_with_file_and_line(self):
        self.assert_contract_failure(
            "## Durable economics <!-- report-module:operations -->",
            "unknown",
        )


class BenchmarksConfigTests(unittest.TestCase):
    def test_valid_config_passes(self):
        vr.validate_benchmarks_config(TEST_BENCHMARKS)  # no raise

    def test_missing_default_fails(self):
        cfg = {"layerDefaults": {}, "symbols": {"SMH": {"name": {"zh": "x", "en": "y"}}}}
        expect_fail(self, lambda: vr.validate_benchmarks_config(cfg))

    def test_layer_default_symbol_must_be_defined(self):
        cfg = {
            "default": "SMH",
            "layerDefaults": {"power": "XLU"},
            "symbols": {"SMH": {"name": {"zh": "x", "en": "y"}}},  # XLU missing
        }
        expect_fail(self, lambda: vr.validate_benchmarks_config(cfg))


class OverrideValidationTests(unittest.TestCase):
    def test_override_differs_from_default_without_rationale_fails(self):
        # resources default is COPX; override SMH differs → rationale required.
        report = {"id": "copx-2026", "chainLayer": "resources", "isCurrent": True, "benchmarkSymbol": "SMH"}
        expect_fail(self, lambda: vr.validate_enrichment_fields(report, 0, {}, TEST_BENCHMARKS))

    def test_unknown_override_symbol_fails(self):
        report = {"id": "x-2026", "chainLayer": "power", "isCurrent": True, "benchmarkSymbol": "ZZZ"}
        expect_fail(self, lambda: vr.validate_enrichment_fields(report, 0, {}, TEST_BENCHMARKS))

    def test_override_on_non_chain_report_fails(self):
        report = {"id": "x-2026", "isCurrent": True, "benchmarkSymbol": "SMH"}  # no chainLayer
        expect_fail(self, lambda: vr.validate_enrichment_fields(report, 0, {}, TEST_BENCHMARKS))

    def test_rationale_without_override_fails(self):
        report = {"id": "x-2026", "chainLayer": "compute", "isCurrent": True, "benchmarkRationale": BILINGUAL}
        expect_fail(self, lambda: vr.validate_enrichment_fields(report, 0, {}, TEST_BENCHMARKS))


class MonitoringReadingTests(unittest.TestCase):
    """v6 Track 2 (docs/research-hub-v6-plan.md §3.1): optional graded reading on
    monitoring items; readingAsOf is required iff reading is present."""

    def make_report(self, **item_extra):
        item = {
            "id": "kpi-one",
            "thesis": "bull",
            "metric": BILINGUAL,
            "trigger": BILINGUAL,
            "latest": BILINGUAL,
            "nextCheck": "2026-10",
        }
        item.update(item_extra)
        return {"id": "x-2026", "monitoring": [item]}

    def test_graded_reading_passes(self):
        vr.validate_monitoring(
            self.make_report(reading="within", readingAsOf="2026-07-30"), 0
        )  # no raise

    def test_ungraded_item_passes(self):
        vr.validate_monitoring(self.make_report(), 0)  # no raise

    def test_next_check_date_accepts_month_or_day(self):
        for value in ("2026-07", "2024-02-29"):
            with self.subTest(value=value):
                vr.validate_monitoring(self.make_report(nextCheckDate=value), 0)

    def test_next_check_date_rejects_invalid_calendar_dates(self):
        for value in ("2026-13", "2026-02-29", "2026-07-1"):
            with self.subTest(value=value):
                expect_fail(self, lambda: vr.validate_monitoring(self.make_report(nextCheckDate=value), 0))

    def test_invalid_reading_enum_fails(self):
        report = self.make_report(reading="fine", readingAsOf="2026-07-30")
        expect_fail(self, lambda: vr.validate_monitoring(report, 0))

    def test_reading_without_reading_as_of_fails(self):
        report = self.make_report(reading="breached")
        expect_fail(self, lambda: vr.validate_monitoring(report, 0))

    def test_reading_as_of_without_reading_fails(self):
        report = self.make_report(readingAsOf="2026-07-30")
        expect_fail(self, lambda: vr.validate_monitoring(report, 0))

    def test_malformed_reading_as_of_fails(self):
        report = self.make_report(reading="unclear", readingAsOf="2026-07")
        expect_fail(self, lambda: vr.validate_monitoring(report, 0))


class TriggerLinkReferentialTests(unittest.TestCase):
    """v6 Track 2 (spec §3.1): stanceTriggers.*.monitoringIds must reference
    monitoring[].id in the same report; duplicates fail."""

    def make_report(self, monitoring_ids):
        return {
            "id": "x-2026",
            "monitoring": [{"id": "kpi-one"}, {"id": "kpi-two"}],
            "stanceTriggers": {
                "upgrade": dict(BILINGUAL),
                "downgrade": {**BILINGUAL, "monitoringIds": monitoring_ids},
            },
        }

    def test_valid_link_passes(self):
        vr.validate_stance_triggers(self.make_report(["kpi-one", "kpi-two"]), 0)  # no raise

    def test_unknown_monitoring_id_fails(self):
        expect_fail(self, lambda: vr.validate_stance_triggers(self.make_report(["kpi-gone"]), 0))

    def test_duplicate_monitoring_ids_fail(self):
        expect_fail(
            self, lambda: vr.validate_stance_triggers(self.make_report(["kpi-one", "kpi-one"]), 0)
        )

    def test_empty_monitoring_ids_fails(self):
        expect_fail(self, lambda: vr.validate_stance_triggers(self.make_report([]), 0))

    def test_non_list_monitoring_ids_fails(self):
        expect_fail(self, lambda: vr.validate_stance_triggers(self.make_report("kpi-one"), 0))

    def test_link_without_monitoring_array_fails(self):
        report = self.make_report(["kpi-one"])
        del report["monitoring"]
        expect_fail(self, lambda: vr.validate_stance_triggers(report, 0))


class TriggerLinkEnforcementTests(unittest.TestCase):
    """ENFORCE_TRIGGER_LINKS rollout flag (spec §3.1): warn-only while False,
    hard failure once True — same pattern as ENFORCE_STANCE_V2."""

    CHAIN_REPORT_NO_LINKS = {
        "id": "x-2026",
        "chainLayer": "power",
        "isCurrent": True,
        "stanceTriggers": {"downgrade": dict(BILINGUAL)},
    }

    def with_flag(self, enforce, fn):
        original = vr.ENFORCE_TRIGGER_LINKS
        vr.ENFORCE_TRIGGER_LINKS = enforce
        try:
            return fn()
        finally:
            vr.ENFORCE_TRIGGER_LINKS = original

    def test_flag_off_missing_downgrade_links_warns_only(self):
        def run():
            output = io.StringIO()
            with redirect_stdout(output):
                vr.validate_trigger_link_requirements(dict(self.CHAIN_REPORT_NO_LINKS), 0)
            return output.getvalue()

        output = self.with_flag(False, run)
        self.assertIn("WARN", output)
        self.assertIn("monitoringIds", output)

    def test_flag_on_missing_downgrade_links_fails(self):
        self.with_flag(
            True,
            lambda: expect_fail(
                self,
                lambda: vr.validate_trigger_link_requirements(dict(self.CHAIN_REPORT_NO_LINKS), 0),
            ),
        )

    def test_flag_on_linked_downgrade_passes(self):
        report = {
            "id": "x-2026",
            "chainLayer": "power",
            "isCurrent": True,
            "stance": "cautious",
            "monitoring": [{"id": "kpi-one"}],
            "stanceTriggers": {
                "downgrade": {**BILINGUAL, "monitoringIds": ["kpi-one"]},
                "upgrade": {**BILINGUAL, "monitoringIds": ["kpi-one"]},
            },
        }
        self.with_flag(True, lambda: vr.validate_trigger_link_requirements(report, 0))  # no raise

    def test_flag_on_non_chain_report_exempt(self):
        report = {"id": "x-2026", "stanceTriggers": {"downgrade": dict(BILINGUAL)}}
        self.with_flag(True, lambda: vr.validate_trigger_link_requirements(report, 0))  # no raise


class UpgradeTriggerLinkTests(unittest.TestCase):
    """v7 §3.2: current-chain reports with stance != bullish must also link
    stanceTriggers.upgrade via monitoringIds (same ENFORCE_TRIGGER_LINKS gate)."""

    @staticmethod
    def chain_report(stance, upgrade=None, **extra):
        triggers = {"downgrade": {**BILINGUAL, "monitoringIds": ["kpi-one"]}}
        if upgrade is not None:
            triggers["upgrade"] = upgrade
        return {
            "id": "x-2026",
            "chainLayer": "power",
            "isCurrent": True,
            "stance": stance,
            "monitoring": [{"id": "kpi-one"}],
            "stanceTriggers": triggers,
            **extra,
        }

    def with_flag(self, enforce, fn):
        original = vr.ENFORCE_TRIGGER_LINKS
        vr.ENFORCE_TRIGGER_LINKS = enforce
        try:
            return fn()
        finally:
            vr.ENFORCE_TRIGGER_LINKS = original

    def test_flag_on_non_bullish_without_upgrade_links_fails(self):
        for stance in ("constructive", "neutral-watch", "cautious", "bearish-avoid"):
            with self.subTest(stance=stance):
                for upgrade in (None, dict(BILINGUAL), {**BILINGUAL, "monitoringIds": []}):
                    output = self.with_flag(
                        True,
                        lambda: capture_fail(
                            self,
                            lambda: vr.validate_trigger_link_requirements(
                                self.chain_report(stance, upgrade), 0
                            ),
                        ),
                    )
                    self.assertIn("stanceTriggers.upgrade", output)

    def test_flag_off_non_bullish_without_upgrade_links_warns_only(self):
        def run():
            output = io.StringIO()
            with redirect_stdout(output):
                vr.validate_trigger_link_requirements(
                    self.chain_report("cautious", dict(BILINGUAL)), 0
                )
            return output.getvalue()

        output = self.with_flag(False, run)
        self.assertIn("WARN", output)
        self.assertIn("stanceTriggers.upgrade", output)

    def test_flag_on_bullish_without_upgrade_passes(self):
        report = self.chain_report("bullish")
        self.with_flag(True, lambda: vr.validate_trigger_link_requirements(report, 0))  # no raise

    def test_flag_on_bullish_still_requires_downgrade_links(self):
        report = self.chain_report("bullish")
        report["stanceTriggers"]["downgrade"] = dict(BILINGUAL)
        output = self.with_flag(
            True, lambda: capture_fail(self, lambda: vr.validate_trigger_link_requirements(report, 0))
        )
        self.assertIn("stanceTriggers.downgrade", output)

    def test_flag_on_non_chain_and_archived_reports_exempt(self):
        non_chain = self.chain_report("cautious", chainLayer=None)
        archived = self.chain_report("cautious", isCurrent=False)
        for report in (non_chain, archived):
            self.with_flag(True, lambda: vr.validate_trigger_link_requirements(report, 0))  # no raise

    def test_every_current_chain_non_bullish_report_links_its_upgrade_trigger(self):
        reports = json.loads(vr.REPORTS_JSON.read_text(encoding="utf-8"))
        missing = []
        for report in reports:
            if not vr.is_current_chain_report(report) or report.get("stance") == "bullish":
                continue
            upgrade = (report.get("stanceTriggers") or {}).get("upgrade") or {}
            ids = upgrade.get("monitoringIds")
            known = {item["id"] for item in report.get("monitoring") or []}
            if not ids or not set(ids).issubset(known):
                missing.append(report["id"])
        self.assertEqual(missing, [])


class LastUpdateVsPriceAnchorTests(unittest.TestCase):
    """v7 §2.4: lastUpdate >= priceAsOf (hard check, no rollout flag)."""

    @staticmethod
    def report(last_update, price_as_of):
        return {"id": "x-2026", "lastUpdate": last_update, "priceAsOf": price_as_of}

    def test_last_update_before_price_as_of_fails(self):
        output = capture_fail(
            self,
            lambda: vr.validate_last_update_not_before_price_anchor(
                self.report("2026-07-30", "2026-07-31"), 0
            ),
        )
        self.assertIn("x-2026", output)
        self.assertIn("lastUpdate", output)
        self.assertIn("priceAsOf", output)

    def test_equal_dates_pass(self):
        vr.validate_last_update_not_before_price_anchor(self.report("2026-07-31", "2026-07-31"), 0)

    def test_later_last_update_passes(self):
        # Mode A fact update: lastUpdate moves, priceAsOf keeps the old anchor.
        vr.validate_last_update_not_before_price_anchor(self.report("2026-10-20", "2026-07-31"), 0)

    def test_check_runs_from_enrichment_validation(self):
        report = {**self.report("2026-07-30", "2026-07-31"), "tags": ["x"]}
        output = capture_fail(
            self, lambda: vr.validate_enrichment_fields(report, 0, {"x-2026": report}, TEST_BENCHMARKS)
        )
        self.assertIn("is earlier than priceAsOf", output)

    def test_shipped_book_satisfies_rule(self):
        reports = json.loads(vr.REPORTS_JSON.read_text(encoding="utf-8"))
        violators = [
            report["id"]
            for report in reports
            if "priceAsOf" in report and report["lastUpdate"] < report["priceAsOf"]
        ]
        self.assertEqual(violators, [])


class TriggerLinkBackfillTests(unittest.TestCase):
    """PR-4: the flag is flipped on and the shipped book satisfies it.

    These two assertions are what stop the flag from silently regressing to
    warn-first, and what stop a new current-chain report from landing unlinked.
    """

    def test_enforcement_flag_is_on(self):
        self.assertTrue(vr.ENFORCE_TRIGGER_LINKS)

    def test_every_current_chain_report_links_its_downgrade_trigger(self):
        reports = json.loads(vr.REPORTS_JSON.read_text(encoding="utf-8"))
        missing = []
        for report in reports:
            if not vr.is_current_chain_report(report):
                continue
            downgrade = (report.get("stanceTriggers") or {}).get("downgrade") or {}
            ids = downgrade.get("monitoringIds")
            known = {item["id"] for item in report.get("monitoring") or []}
            if not ids or not set(ids).issubset(known):
                missing.append(report["id"])
        self.assertEqual(missing, [])


class NonChainFreshnessTests(unittest.TestCase):
    """ENFORCE_NONCHAIN_FRESHNESS rollout flag: current non-chain reports must carry
    priceSymbol + priceAsOf (update_prices.py's inclusion predicate) and — unless they
    are ETF reports — reportedPeriod. Warn-only while False, hard failure once True."""

    FRESH = {
        "id": "spotify-2026",
        "isCurrent": True,
        "priceSymbol": "SPOT",
        "priceAsOf": "2026-08-05",
        "reportedPeriod": "Q2 2026",
        "tags": ["流媒体"],
    }

    def with_flag(self, enforce, fn):
        original = vr.ENFORCE_NONCHAIN_FRESHNESS
        vr.ENFORCE_NONCHAIN_FRESHNESS = enforce
        try:
            return fn()
        finally:
            vr.ENFORCE_NONCHAIN_FRESHNESS = original

    def run_capturing(self, report):
        output = io.StringIO()
        with redirect_stdout(output):
            vr.validate_nonchain_freshness(report, 0)
        return output.getvalue()

    def report_without(self, *fields, **extra):
        report = {**self.FRESH, **extra}
        for field in fields:
            report.pop(field, None)
        return report

    def test_complete_nonchain_report_is_silent(self):
        self.assertEqual(self.run_capturing(dict(self.FRESH)), "")

    def test_flag_off_missing_price_as_of_warns_only(self):
        output = self.with_flag(
            False, lambda: self.run_capturing(self.report_without("priceAsOf", id="coinbase-2026"))
        )
        self.assertIn("WARN", output)
        self.assertIn("coinbase-2026", output)
        self.assertIn("priceAsOf", output)

    def test_flag_off_missing_price_symbol_warns_only(self):
        output = self.with_flag(
            False,
            lambda: self.run_capturing(
                self.report_without("priceSymbol", "priceAsOf", id="salesforce-2026")
            ),
        )
        self.assertIn("priceSymbol", output)
        self.assertIn("priceAsOf", output)

    def test_flag_off_missing_reported_period_warns_only(self):
        output = self.with_flag(
            False, lambda: self.run_capturing(self.report_without("reportedPeriod", id="netflix-2026"))
        )
        self.assertIn("WARN", output)
        self.assertIn("reportedPeriod", output)

    def test_flag_on_missing_price_as_of_fails(self):
        self.with_flag(
            True,
            lambda: expect_fail(
                self, lambda: vr.validate_nonchain_freshness(self.report_without("priceAsOf"), 0)
            ),
        )

    def test_flag_on_complete_report_passes(self):
        self.with_flag(True, lambda: vr.validate_nonchain_freshness(dict(self.FRESH), 0))  # no raise

    def test_archived_report_is_exempt(self):
        report = self.report_without(
            "priceSymbol", "priceAsOf", "reportedPeriod", id="coinbase-2026-pre-rerun", isCurrent=False
        )
        self.with_flag(True, lambda: vr.validate_nonchain_freshness(report, 0))  # no raise

    def test_chain_report_is_exempt(self):
        # Chain reports are already covered by ENFORCE_CHAIN_ENRICHMENT; this rule
        # must not double-report them.
        report = self.report_without(
            "priceSymbol", "priceAsOf", "reportedPeriod", id="x-2026", chainLayer="power"
        )
        self.with_flag(True, lambda: vr.validate_nonchain_freshness(report, 0))  # no raise

    def test_enforcement_flag_is_on(self):
        # v7 §3.4: flipped once every current non-chain report passed.
        self.assertTrue(vr.ENFORCE_NONCHAIN_FRESHNESS)

    def test_flag_on_shipped_book_passes(self):
        reports = json.loads(vr.REPORTS_JSON.read_text(encoding="utf-8"))
        output = io.StringIO()
        with redirect_stdout(output):
            for idx, report in enumerate(reports):
                self.with_flag(True, lambda: vr.validate_nonchain_freshness(report, idx))
        self.assertEqual(output.getvalue(), "")

    def test_etf_report_is_exempt_from_reported_period_only(self):
        etf = self.report_without("reportedPeriod", id="igv-2026", tags=["ETF", "软件行业"])
        self.with_flag(True, lambda: vr.validate_nonchain_freshness(etf, 0))  # no raise

        no_anchor = self.report_without(
            "reportedPeriod", "priceAsOf", id="igv-2026", tags=["ETF", "软件行业"]
        )
        self.with_flag(
            True, lambda: expect_fail(self, lambda: vr.validate_nonchain_freshness(no_anchor, 0))
        )


if __name__ == "__main__":
    unittest.main()
