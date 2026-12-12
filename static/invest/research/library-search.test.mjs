import test from 'node:test';
import assert from 'node:assert/strict';

globalThis.window = {};
await import('./library-search.js');
const { readFilters, writeFilters, search } = window.ResearchLibrary;
const chip = { id: 'tsmc', company: 'TSMC', ticker: 'NYSE: TSM / TWSE: 2330', chainLayer: 'fab', tags: ['晶圆代工', '先进制程'] };
const eda = { id: 'synopsys', priceSymbol: 'SNPS', tagsEn: ['chip design'] };
const layers = new Map([['fab', { zh: '晶圆代工', en: 'Foundry' }]]);
const entries = [
    { id: 'a', signalId: 'shared', publishedDate: '2026-12-03', reportId: 'tsmc', title: { zh: '台积电十月', en: 'TSMC October' } },
    { id: 'b', signalId: 'shared', publishedDate: '2026-12-12', reportId: 'tsmc', title: { zh: '台积电十一月', en: 'TSMC November' } },
    { id: 'c', publishedDate: '2026-12-01', reportId: 'synopsys', title: { zh: '台积电认证', en: 'TSMC certification' } }
];
const query = (text, reports = [chip, eda]) => search(reports, entries, layers, text);

test('matches symbols, alternate tickers, bilingual titles, layers and tags, without duplicate report rows', () => {
    assert.deepEqual(query(' ＳｎｐＳ ').direct, [eda]);
    assert.deepEqual(query('2330').direct, [chip]);
    assert.deepEqual(query('晶圆代工').topics, [chip]);
    assert.deepEqual(query('foundry').topics, [chip]);
    assert.deepEqual(query('DESIGN').topics, [eda]);
    const hits = query('晶圆代工', [{ ...chip, title: '晶圆代工' }]);
    assert.equal(hits.direct.length, 1);
    assert.equal(hits.topics.length, 0);
    assert.equal(query('TSMC').mentions.length, 2);
});

test('groups headline mentions under their actual reports and keeps distinct publications for the same signal', () => {
    const { direct, topics, mentions } = query('台积电', [eda, chip]);
    assert.deepEqual(direct, []);
    assert.deepEqual(topics, []);
    assert.deepEqual(mentions.map(({ report, updates }) => [report.id, updates.map(u => u.id)]),
        [['synopsys', ['c']], ['tsmc', ['b', 'a']]]);
    assert.deepEqual(query('台积电', [chip]).mentions.map(group => group.report), [chip]);
    assert.deepEqual(entries.map(e => e.id), ['a', 'b', 'c']);
});

test('unfiltered directory includes reports without updates, while an empty result stays empty', () => {
    const etf = { id: 'smh' };
    assert.deepEqual(query(' ', [etf]), { direct: [etf], topics: [], mentions: [] });
    assert.deepEqual(query('台积电', [etf]), { direct: [], topics: [], mentions: [] });
    assert.deepEqual(search([chip], [], layers, 'TSM').direct, [chip]);
});

test('round-trips combined URL filters, leaving language, publication date and section intact', () => {
    const params = new URLSearchParams('view=library&lang=zh&date=2026-12-12');
    const state = { query: '台积电 & #', collection: 'chain', stance: 'cautious', layer: 'fab', letter: '#', sort: 'ticker' };
    writeFilters(params, state);
    assert.deepEqual(readFilters(new URLSearchParams(params.toString())), state);
    writeFilters(params, readFilters(new URLSearchParams()));
    assert.equal(params.toString(), 'view=library&lang=zh&date=2026-12-12');
    assert.deepEqual(readFilters(new URLSearchParams('layer=%22&sort=undefined&letter=%40&stance=foo&collection=bogus')), readFilters(new URLSearchParams()));
});
