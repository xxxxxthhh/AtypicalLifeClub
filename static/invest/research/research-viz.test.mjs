import assert from 'node:assert/strict';
import { test } from 'node:test';

import { buildModel, freshness } from './research-viz.mjs';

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
