import test from 'node:test';
import assert from 'node:assert/strict';
import { sectionFor, sectionUrl } from './home-navigation.mjs';

const page = query => new URL('https://example.com/invest/research/' + query);

test('the reading page defaults to updates and accepts legacy section links', () => {
    for (const [query, section] of [
        ['', 'news'], ['?view=unknown', 'news'], ['?date=2026-12-12&type=facts', 'news'],
        ['?q=TSM', 'library'], ['?layer=optical', 'library'], ['?sort=relative', 'library'],
        ['?view=news&q=TSM', 'news'], ['?view=score&letter=G', 'score'],
        ['?view=score#report-list', 'library'], ['#updateMatches', 'library'],
        ['?q=AVGO#homeMap', 'score'], ['?view=library#daily-updates', 'news']
    ]) assert.equal(sectionFor(page(query)), section, query);
});

test('switching sections carries both filter sets and removes stale anchors', () => {
    const current = page('?date=2026-12-04&type=facts&lang=en&q=台积电&layer=foundry#report-list');
    const result = sectionUrl(current, 'score', 'zh');
    assert.equal(sectionFor(result), 'score');
    assert.equal(result.hash, '');
    assert.deepEqual(Object.fromEntries(result.searchParams), {
        date: '2026-12-04', type: 'facts', lang: 'zh', q: '台积电', layer: 'foundry', view: 'score'
    });
    assert.equal(current.hash, '#report-list');
});

test('concurrent consumers share the same request, retry failures and only load local data names', async t => {
    const { window, fetch } = globalThis;
    t.after(() => Object.assign(globalThis, { window, fetch }));
    globalThis.window = {};
    await import('./research-data.js');
    const { get } = globalThis.window.ResearchData;
    let attempts = 0;
    globalThis.fetch = async (url, options) => {
        assert.equal(url, '/invest/research/data/daily-updates.json');
        assert.equal(options.cache, 'no-store');
        attempts++;
        if (attempts === 1) return {ok: false, status: 503};
        if (attempts === 2) return {ok: true, json: () => JSON.parse('{')};
        return {ok: true, json: () => ({ entries: [] })};
    };
    await assert.rejects(get('../other'), /Invalid data source/);
    await assert.rejects(get('daily-updates'), {status: 503});
    await assert.rejects(get('daily-updates'), SyntaxError);
    const result = get('daily-updates');
    assert.equal(get('daily-updates'), result);
    assert.deepEqual(await result, { entries: [] });
    assert.equal(await get('daily-updates'), await result);
    assert.equal(attempts, 3);
});
