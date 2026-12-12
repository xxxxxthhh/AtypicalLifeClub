import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { buildEvolution, evolutionHtml } from './evolution.mjs';

const zhEn = zh => ({ zh, en: 'English ' + zh });
const report = {
    id: 'a',
    stanceHistory: [
        { date: '2026-07-02', stance: 'neutral-watch' },
        { date: '2026-07-02', stance: 'cautious', conviction: 'medium' },
        { date: '2026-07-06', stance: 'cautious', conviction: 'low' },
        { date: '2026-09-01', stance: 'neutral-watch', conviction: 'medium', note: zhEn('<note>') }
    ]
};
const update = {
    id: 'first', reportId: 'a', signalId: 'shared-link', type: 'facts',
    title: zhEn('<item>'), meaning: zhEn('meaning'), change: zhEn('change'), next: zhEn('next'),
    publishedDate: '2026-09-02', evidenceDate: '2026-04-06'
};

test('same-day legacy seeds and same-stance reviews never count as actual changes', () => {
    const model = buildEvolution(report, []);
    assert.deepEqual(model.records.map(e => e.kind), ['change', 'review', 'legacy', 'migration']);
    assert.equal(model.changes, 1);
    assert.deepEqual(model.turns.map(e => e.entry.stance), ['cautious', 'neutral-watch']);
    assert.equal(model.records[0].prev.stance, 'cautious');
    const html = evolutionHtml(model, 'zh');
    assert.match(html, /维持立场/);
    assert.match(html, /口径迁移/);
    assert.match(html, /旧口径记录/);
    assert.match(html, /&lt;note&gt;/);
    assert.doesNotMatch(html, /<note>/);
});

test('NVDA begins at its first conviction record while retaining both sides of its migration', () => {
    const reports = JSON.parse(readFileSync(new URL('../data/reports.json', import.meta.url), 'utf8'));
    const nvda = reports.find(r => r.id === 'nvidia-2026');
    const early = nvda.stanceHistory.filter(entry => entry.date <= '2026-07-31');
    const model = buildEvolution({ ...nvda, stanceHistory: early }, []);
    assert.deepEqual(model.turns.map(t => [t.date, t.entry.stance]), [['2026-07-07', 'constructive']]);
    assert.equal(model.changes, 0);
    assert.deepEqual(model.records.map(t => t.kind), ['review', 'migration', 'legacy']);
    const [overview, detail] = evolutionHtml(model, 'zh').split('<div id="evolutionRecords"');
    assert.doesNotMatch(overview, /2026-06-26|中性观察|只看改判/);
    assert.match(detail, /2026-06-26/);
    assert.match(detail, /中性观察/);
    assert.match(detail, /旧口径之间的差异不计为改判/);
});

test('a missing conviction at the end does not erase a change from a formal stance', () => {
    const history = [report.stanceHistory[1], { date: '2026-07-04', stance: 'neutral-watch' }];
    const model = buildEvolution({ stanceHistory: history }, []);
    assert.equal(model.changes, 1);
    assert.equal(model.records[0].kind, 'change');
    assert.deepEqual(model.turns.map(t => t.entry), history);
});

test('a report with one known stance retains an initial record, without a change action', () => {
    const model = buildEvolution({ id: 'b', stanceHistory: report.stanceHistory.slice(1, 2) }, [update]);
    assert.equal(model.changes, 0);
    assert.equal(model.records[0].kind, 'initial');
    assert.equal(model.latest, undefined);
    const html = evolutionHtml(model, 'en', { unavailable: true });
    assert.match(html, /Initial view/);
    assert.match(html, /could not be verified/);
    assert.doesNotMatch(html, /data-history="changes"/);
    assert.deepEqual(buildEvolution({ id: 'archive' }, []).records, []);
});

test('journal IDs identify publications independently of reused evidence, never manufacturing calls', () => {
    const later = { ...update, id: 'second', publishedDate: '2026-09-05', type: 'stance' };
    const source = [update, { ...update, reportId: 'b', id: 'elsewhere' }, later];
    const before = structuredClone(source);
    const model = buildEvolution(report, source);
    assert.deepEqual(source, before);
    assert.deepEqual(model.records.slice(0, 3).map(e => e.id), ['update-second', 'update-first', 'stance-3']);
    assert.equal(model.latest.entry, later);
    assert.equal(model.changes, 1);
    const html = evolutionHtml(model, 'en');
    assert.match(html, /2026-09-05/);
    assert.match(html, /2026-04-06/);
    assert.match(html, /English &lt;item&gt;/);
    for (const key of ['meaning', 'change', 'next']) assert.match(html, new RegExp('English ' + key));
    assert.equal((html.match(/monitoring-dashboard.html\?lang=en#signal-shared-link/g) || []).length, 2);
    assert.doesNotMatch(html, /elsewhere|<item>/);
});

test('every published update has its own bilingual timeline entry and links to its own evidence and layer', () => {
    const data = name => JSON.parse(readFileSync(new URL('../data/' + name + '.json', import.meta.url), 'utf8'));
    const reports = data('reports');
    const { entries } = data('daily-updates');
    const seen = new Set();
    for (const report of reports) {
        const timeline = buildEvolution(report, entries);
        const order = report.stanceHistory || [];
        const changes = order.filter((entry, i) => i && 'conviction' in order[i - 1] && order[i - 1].stance !== entry.stance);
        assert.equal(timeline.changes, changes.length, report.id);
        for (const lang of ['zh', 'en']) {
            const html = evolutionHtml(timeline, lang);
            for (const {entry, id} of timeline.records.filter(record => record.kind === 'update')) {
                assert.equal(entry.reportId, report.id);
                assert.equal(id, 'update-' + entry.id);
                const ids = html.split('id="' + id + '"');
                assert.equal(ids.length, 2, entry.id);
                const row = ids[1].split('</li>')[0];
                assert.ok(row.includes('monitoring-dashboard.html?lang=' + lang + '#signal-' + entry.signalId), id);
                assert.equal(row.includes('coverage-map.html?'), Boolean(report.chainLayer));
                if (report.chainLayer) assert.ok(row.includes('#layer-' + report.chainLayer + '"'));
                seen.add(entry.id);
            }
        }
    }
    assert.equal(seen.size, entries.length);
});
