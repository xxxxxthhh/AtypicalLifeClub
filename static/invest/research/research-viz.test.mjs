import assert from 'node:assert/strict';
import { test } from 'node:test';

import { buildModel, freshness, lastStanceChange, signedPct, signedPoints, todayMs, verdictCardHtml, watchQueue } from './research-viz.mjs';

function monitoringCounts(item, today) {
    const model = buildModel({ reports: [{ id: 'fixture', stance: 'neutral-watch', monitoring: [item] }] });
    const { dated, overdue } = freshness(model, Date.parse(today));
    return { dated, overdue };
}

test('month-precision monitoring awaits confirmation after month end until there is a later reading', () => {
    const item = { nextCheckDate: '2024-02' };
    assert.deepEqual(monitoringCounts(item, '2024-02-15'), { dated: 1, overdue: 0 });
    assert.deepEqual(monitoringCounts(item, '2024-02-29'), { dated: 1, overdue: 0 });
    assert.deepEqual(monitoringCounts(item, '2024-03-01'), { dated: 1, overdue: 1 });
    assert.deepEqual(monitoringCounts({ ...item, readingAsOf: '2024-02-29' }, '2024-03-01'), { dated: 1, overdue: 1 });
    assert.deepEqual(monitoringCounts({ ...item, readingAsOf: '2024-03-01' }, '2024-03-01'), { dated: 1, overdue: 0 });
});

test('day-precision monitoring can await confirmation within the same month', () => {
    const item = { nextCheckDate: '2026-07-07' };
    assert.deepEqual(monitoringCounts(item, '2026-07-06'), { dated: 1, overdue: 0 });
    assert.deepEqual(monitoringCounts(item, '2026-07-07'), { dated: 1, overdue: 0 });
    assert.deepEqual(monitoringCounts(item, '2026-07-08'), { dated: 1, overdue: 1 });
    assert.deepEqual(monitoringCounts({ ...item, readingAsOf: '2026-07-06' }, '2026-07-08'), { dated: 1, overdue: 1 });
    assert.deepEqual(monitoringCounts({ ...item, readingAsOf: '2026-07-07' }, '2026-07-08'), { dated: 1, overdue: 1 });
    assert.deepEqual(monitoringCounts({ ...item, readingAsOf: '2026-07-08' }, '2026-07-08'), { dated: 1, overdue: 0 });
});

test('monitoring without a valid event date does not enter the dated count', () => {
    assert.deepEqual(monitoringCounts({}, '2026-07-08'), { dated: 0, overdue: 0 });
    assert.deepEqual(monitoringCounts({ nextCheckDate: '2026-02-29' }, '2026-07-08'), { dated: 0, overdue: 0 });
});

test('a legacy baseline and a review do not become a change in the watch list or the verdict drawer', () => {
    const history = [
        { date: '2026-06-26', stance: 'neutral-watch', price: 91 },
        { date: '2026-07-07', stance: 'constructive', price: 98, conviction: 'medium' },
        { date: '2026-07-09', stance: 'constructive', price: 97, conviction: 'low' }
    ];
    const report = {id: 'chip', stance: 'constructive', stanceHistory: history};
    const model = buildModel({reports: [report]});
    assert.equal(lastStanceChange(report), null);
    assert.deepEqual(watchQueue(model, {now: Date.parse('2026-07-12')}), []);
    const html = verdictCardHtml(report, model, 'zh', {reportHref: 'view.html?id=chip&lang=zh', enhanced: true});
    assert.doesNotMatch(html, /2026-06-26/);
    assert.match(html, /2026-07-07/);
    assert.match(html, /view.html\?id=chip&amp;lang=zh#evolution/);
    const change = {date:'2026-07-10', stance: 'neutral-watch', conviction: 'high'};
    const held = {...change, date:'2026-07-11'};
    const revised = {...report, stance: held.stance, stanceHistory: [...history, change, held]};
    assert.deepEqual(lastStanceChange(revised), {from:history.at(-1), to:change});
});

test('ending coverage is a separate bilingual decision, never an inferred downgrade', () => {
    const report = { id: 'chip', stance: 'bearish-avoid' };
    const model = buildModel({ reports: [report] });
    assert.doesNotMatch(verdictCardHtml(report, model, 'zh'), /rv-coverage-exit/);
    const withExit = { ...report, coverageExit: { zh: '产线关闭且有替代数据', en: 'Closure & <replacement>' } };
    const zh = verdictCardHtml(withExit, model, 'zh', { enhanced: true });
    assert.match(zh, /何时停止独立追踪.*产线关闭且有替代数据/);
    assert.doesNotMatch(zh, /Closure|rv-trigger-downgrade/);
    assert.match(verdictCardHtml(withExit, model, 'en'), /When to end standalone coverage.*Closure &amp; &lt;replacement&gt;/);
    assert.doesNotMatch(verdictCardHtml(withExit, model, 'en', { compact: true }), /rv-coverage-exit/);
});

test('price changes and differences in returns have distinct units', () => {
    assert.equal(signedPct(-1.15), '−1.2%');
    assert.equal(signedPoints(-1.15, 'zh'), '−1.2 个百分点');
    assert.equal(signedPoints(0.02), '0.0 pp');
    assert.equal(signedPoints(2, 'en'), '+2.0 pp');
    assert.equal(signedPoints(null), '—');
});

test('the watch window uses the publication day and excludes stale or month-only estimates', () => {
    const now = todayMs(new Date('2026-12-12T16:00:00Z'));
    assert.equal(now, Date.parse('2026-12-13'));
    const entries = [
        {reportId:'stale', status:'stale', expectedDate:'2026-12-15'},
        {reportId:'month', precision:'month', expectedDate:'2026-12'},
        {reportId:'past', expectedDate:'2026-12-12'},
        {reportId:'today', expectedDate:'2026-12-13'},
        {reportId:'boundary', expectedDate:'2027-01-03'},
        {reportId:'outside', expectedDate:'2027-01-04'}
    ];
    const reports = entries.map(e => ({id:e.reportId, stance:'cautious'}));
    const model = buildModel({reports, earnings:{entries}});
    assert.deepEqual(watchQueue(model, {now}).map(i => i.report.id), ['today', 'boundary']);
});
