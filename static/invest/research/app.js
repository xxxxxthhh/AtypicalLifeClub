let reports = [];
let pricesByReportId = new Map();
let verdictsByReportId = new Map();
let verdictsLoaded = false;
let layerTitles = new Map();
let reportsLoadFailed = false;
let pricesLoadedSuccessfully = false;
let currentLang = chooseInitialLanguage();
const CURRENCY_DATA_URL = '/invest/currency/data/historical.json';
const METALS_DATA_URL = '/invest/metals/data/historical.json';
const STANCE_SORT = { bullish: 0, constructive: 1, 'neutral-watch': 2, cautious: 3, 'high-risk-watch': 4, 'bearish-avoid': 5 };
const STANCE_TONES = { bullish: 'pos', constructive: 'pos', 'neutral-watch': 'neutral', cautious: 'caution', 'high-risk-watch': 'neg', 'bearish-avoid': 'neg' };

// Stance v2 labels (research-hub v5): chips must keep reading the legacy enum
// (high-risk-watch) until the backfill retires it from top-level stances.
const STANCE_LABELS = {
    zh: {
        'bullish': '看多',
        'constructive': '偏多',
        'neutral-watch': '中性观察',
        'cautious': '谨慎',
        'high-risk-watch': '高风险观察',
        'bearish-avoid': '回避'
    },
    en: {
        'bullish': 'Bullish',
        'constructive': 'Constructive',
        'neutral-watch': 'Neutral',
        'cautious': 'Cautious',
        'high-risk-watch': 'High-Risk Watch',
        'bearish-avoid': 'Avoid'
    }
};

const CONVICTION_LABELS = {
    zh: {
        high: '高确信',
        medium: '中确信',
        low: '低确信'
    },
    en: {
        high: 'High conviction',
        medium: 'Medium conviction',
        low: 'Low conviction'
    }
};

const I18N = {
    zh: {
        documentTitle: 'Invest Research | Atypical Life Club',
        listTitle: '全部研究',
        searchTitle: '搜索结果',
        filteredTitle: '筛选结果',
        linkedCount: (n, u) => `${u} 条更新 · 关联 ${n} 份研究`,
        themeToggle: '深色模式',
        metalGold: '黄金',
        metalCopper: '铜',
        visibleCount: (count) => `显示 ${count} 篇报告`,
        collectionLabel: '研究集合',
        collectionAria: '研究集合筛选',
        collectionAll: '全部研究',
        collectionChain: '产业链研究',
        collectionLibrary: '其他研究',
        collectionReview: '待复核',
        stanceFilterLabel: '立场',
        stanceFilterAria: '按立场筛选研报',
        filterAll: '全部',
        homeLoading: '加载中…',
        homeLinksAria: '研究栏目',
        verdictDrawerAria: '判断卡',
        searchPlaceholder: '搜公司、代码、主题或更新标题',
        searchAria: '搜索公司、代码、主题或研究更新标题',
        layerFilterLabel: '产业层',
        moreFilters: '研究集合、立场与首字母',
        clearFilters: '清除条件',
        reportMatches: n => `匹配 ${n} 份研究`,
        relatedUpdates: (n, u) => `${u} 条更新来自 ${n} 份研究`,
        directMatches: '公司、代码或报告名',
        topicMatches: '产业层或标签相关',
        updateMatches: '更新标题提及',
        mentionHint: '按更新所属报告分组。标题也可能提及其他公司。',
        updateCount: n => `${n} 条`,
        moreMentions: n => `另有 ${n} 条提及`,
        updateDates: (d, e) => `收录 ${d} · 证据 ${e}`,
        updateError: '暂时无法搜索更新标题，仍可查找报告。',
        updateLoading: '正在检索更新标题…',
        evolution: '判断演变',
        points: '个百分点',
        reviewError: '价格数据暂不可用，无法筛选待复核报告。',
        dateRange: (start, end) => `${start} 至 ${end}`,
        letterAria: '按代码首字母筛选',
        loadError: '研报元数据加载失败，请稍后重试。',
        emptyFiltered: '当前筛选条件下暂无研报。',
        reportFallbackTitle: '研究报告',
        latestSignal: '最新信号',
        colCompany: '公司', colStance: '立场', colRelative: '相对基准', colChange: '期间涨跌', colLayer: '链层', colUpdated: '更新',
        sortLabel: '排序', sortUpdated: '最近更新', sortRelative: '相对表现', sortStance: '立场', sortTicker: '代码',
        breadcrumbAria: '面包屑导航', langSwitchAria: '语言切换',
        offChain: '链外', notScored: '待打分', offChainNoScore: '链外·不打分',
        sinceStance: (date) => `立场日 ${date}`, sinceBasis: (date) => `报告锚点 ${date}`
    },
    en: {
        documentTitle: 'Invest Research | Atypical Life Club',
        listTitle: 'All research',
        searchTitle: 'Search results',
        filteredTitle: 'Filtered reports',
        linkedCount: (n, u) => `${u} update${u === 1 ? '' : 's'} across ${n} report${n === 1 ? '' : 's'}`,
        themeToggle: 'Dark mode',
        metalGold: 'Gold',
        metalCopper: 'Copper',
        visibleCount: (count) => `${count} report${count === 1 ? '' : 's'} shown`,
        collectionLabel: 'Collection',
        collectionAria: 'Research collection filter',
        collectionAll: 'All research',
        collectionChain: 'Chain book',
        collectionLibrary: 'Off-chain research',
        collectionReview: 'Review candidates',
        stanceFilterLabel: 'Stance',
        stanceFilterAria: 'Filter reports by stance',
        filterAll: 'All',
        homeLoading: 'Loading…',
        homeLinksAria: 'Research sections',
        verdictDrawerAria: 'Verdict card',
        searchPlaceholder: 'Company, ticker or topic',
        searchAria: 'Search companies, tickers, topics or update titles',
        layerFilterLabel: 'Layer',
        moreFilters: 'Collection, stance and ticker initial',
        clearFilters: 'Clear filters',
        reportMatches: n => `${n} matching report${n === 1 ? '' : 's'}`,
        relatedUpdates: (n, u) => `${u} update${u === 1 ? '' : 's'} from ${n} report${n === 1 ? '' : 's'}`,
        directMatches: 'Company, ticker or report title',
        topicMatches: 'Related layers or tags',
        updateMatches: 'Mentions in update titles',
        mentionHint: 'Grouped by the report each update belongs to. A title may mention other companies.',
        updateCount: n => `${n} update${n === 1 ? '' : 's'}`,
        moreMentions: n => `${n} more mention${n === 1 ? '' : 's'}`,
        updateDates: (d, e) => `Published ${d} · Evidence ${e}`,
        updateError: 'Update titles are unavailable. You can still search reports.',
        updateLoading: 'Searching update titles…',
        evolution: 'Thesis history',
        points: 'pp',
        reviewError: 'Review candidates are unavailable while price data is offline.',
        dateRange: (start, end) => `${start} to ${end}`,
        letterAria: 'Filter by ticker initial',
        loadError: 'Report metadata failed to load. Please try again later.',
        emptyFiltered: 'No reports match the current filters.',
        reportFallbackTitle: 'Research Report',
        latestSignal: 'Latest signal',
        colCompany: 'Company', colStance: 'Stance', colRelative: 'vs benchmark', colChange: 'Price change', colLayer: 'Layer', colUpdated: 'Updated',
        sortLabel: 'Sort', sortUpdated: 'Latest update', sortRelative: 'Relative performance', sortStance: 'Stance', sortTicker: 'Ticker',
        breadcrumbAria: 'Breadcrumb', langSwitchAria: 'Language switch',
        offChain: 'Off-chain', notScored: 'Awaiting score', offChainNoScore: 'Off-chain · not scored',
        sinceStance: (date) => `stance ${date}`, sinceBasis: (date) => `report basis ${date}`
    }
};

const filterState = window.ResearchLibrary.readFilters(new URLSearchParams(location.search));
let reportsReady = false;
let journalEntries; // undefined until validated, null on load/validation failure

// The journal module can finish before DOMContentLoaded or after the directory.
window.addEventListener('research:updates', ({ detail }) => {
    journalEntries = Array.isArray(detail) ? detail : null;
    if (reportsReady && filterState.query.trim()) renderReports();
});

document.addEventListener('DOMContentLoaded', async () => {
    bindThemeToggle();
    bindLanguageSwitch();
    applyStaticTranslations();
    bindRowNavigation();
    setupFilters();
    syncFilterControls();
    window.addEventListener('popstate', restoreFilters);
    // Prices and benchmark results are optional for reading the journal.
    let supplemental;
    const openDirectory = () => {
        renderReports();
        supplemental ??= Promise.all([loadPricesData(), loadVerdictsData(), loadLayerTitles()]).then(() => {
            renderLayerFilter();
            renderReports();
        });
    };
    window.addEventListener('research:library', openDirectory);
    if (!document.getElementById('report-list').hidden) openDirectory();
    await loadReportsData();
    reportsReady = true;
    syncFilterControls();
    renderReports();
    void loadMarketContext();
});

async function loadReportsData() {
    try {
        const data = await window.ResearchData.get('reports');
        if (!Array.isArray(data)) {
            throw new Error('reports.json must be an array');
        }

        reports = sortReportsByLatestUpdate(data.filter(isCurrentReport));
        reportsLoadFailed = false;
    } catch (error) {
        console.error('Failed to load report metadata:', error);
        reports = [];
        reportsLoadFailed = true;
    }
}

async function loadPricesData() {
    try {
        const data = await window.ResearchData.get('prices');
        const entries = Array.isArray(data?.entries) ? data.entries : [];
        pricesByReportId = new Map(entries
            .filter((entry) => entry && typeof entry.reportId === 'string')
            .map((entry) => [entry.reportId, entry]));
        pricesLoadedSuccessfully = true;
    } catch (error) {
        console.warn('Failed to load research prices:', error);
        pricesByReportId = new Map();
        pricesLoadedSuccessfully = false;
    }
}

async function loadVerdictsData() {
    try {
        const data = await window.ResearchData.get('verdicts');
        verdictsByReportId = new Map((data?.entries || []).map((entry) => [entry.reportId, entry]));
        verdictsLoaded = Array.isArray(data?.entries);
    } catch (error) {
        console.warn('Failed to load verdicts:', error);
        verdictsByReportId = new Map();
    }
}

async function loadLayerTitles() {
    try {
        const data = await window.ResearchData.get('coverage-map');
        layerTitles = new Map((data?.layers || []).map((layer) => [layer.id, layer.title]));
    } catch (error) {
        console.warn('Failed to load coverage layers:', error);
        layerTitles = new Map();
    }
}

function tickerLetter(report) {
    const raw = String(report.ticker || '').trim();
    const symbol = raw.includes(':') ? raw.split(':').slice(1).join(':') : raw;
    const first = (symbol.trim() || String(report.company || '').trim()).charAt(0).toUpperCase();
    return /[A-Z]/.test(first) ? first : '#';
}

async function loadMarketContext() {
    const root = document.getElementById('marketContextStrip');
    if (!root) return;

    try {
        const [currencyResponse, metalsResponse, signals] = await Promise.all([
            fetch(CURRENCY_DATA_URL, { cache: 'no-store' }),
            fetch(METALS_DATA_URL, { cache: 'no-store' }),
            window.ResearchData.get('signals')
        ]);
        if (!currencyResponse.ok || !metalsResponse.ok) {
            throw new Error('market context fetch failed');
        }

        const [currency, metals] = await Promise.all([
            currencyResponse.json(),
            metalsResponse.json()
        ]);
        const cny = currency?.current?.rates?.CNY;
        const gold = metals?.current?.['GC=F']?.price;
        const copper = metals?.current?.['HG=F']?.price;
        const newestSignal = (Array.isArray(signals) ? signals : [])
            .slice()
            .sort((a, b) => parseReportDate(b.date) - parseReportDate(a.date))[0];
        if (![cny, gold, copper].every((value) => typeof value === 'number' && Number.isFinite(value)) || !newestSignal) {
            throw new Error('market context data incomplete');
        }

        root.innerHTML = `
            <a class="market-context-item" href="${escapeHtml(withLang('/invest/currency/'))}">USD/CNY ${formatNumber(cny, 4)}</a>
            <a class="market-context-item" href="${escapeHtml(withLang('/invest/metals/'))}">${escapeHtml(t('metalGold'))} ${formatNumber(gold, 1)} · ${escapeHtml(t('metalCopper'))} ${formatNumber(copper, 3)}</a>
            <a class="market-context-item" href="${escapeHtml(withLang(`/invest/research/monitoring-dashboard.html#${signalAnchor(newestSignal)}`))}">${escapeHtml(t('latestSignal'))} ${escapeHtml(newestSignal.date || '')} · ${escapeHtml(localizeSignal(newestSignal.title))}</a>
        `;
        root.hidden = false;
    } catch (error) {
        console.warn('Failed to load market context:', error);
        root.hidden = true;
        root.innerHTML = '';
    }
}

function formatNumber(value, fractionDigits) {
    return Number(value).toLocaleString(undefined, {
        minimumFractionDigits: fractionDigits,
        maximumFractionDigits: fractionDigits
    });
}

function signalAnchor(signal) {
    return `signal-${String(signal?.id || '').replace(/[^A-Za-z0-9_-]/g, '-')}`;
}

function localizeSignal(value) {
    if (!value) return '';
    if (typeof value === 'string') return value;
    if (currentLang === 'en') return value.en || '';
    return value.zh || value.en || '';
}

function applyFilters() {
    let list = reports.filter((report) => {
        if (!matchesCollection(report)) return false;
        if (filterState.stance !== 'all' && report.stance !== filterState.stance) return false;
        if (filterState.letter !== 'all' && tickerLetter(report) !== filterState.letter) return false;
        if (filterState.layer !== 'all' && report.chainLayer !== filterState.layer) return false;
        return true;
    });

    const relOf = (report) => {
        const verdict = verdictsByReportId.get(report.id);
        if (typeof verdict?.relativePct === 'number') return verdict.relativePct;
        return -Infinity;
    };
    const tickerKey = (report) => shortTickerText(report.ticker);
    if (filterState.sort === 'relative') {
        list = [...list].sort((a, b) => relOf(b) - relOf(a));
    } else if (filterState.sort === 'stance') {
        list = [...list].sort((a, b) => (STANCE_SORT[a.stance] ?? 9) - (STANCE_SORT[b.stance] ?? 9) || relOf(b) - relOf(a));
    } else if (filterState.sort === 'ticker') {
        list = [...list].sort((a, b) => tickerKey(a).localeCompare(tickerKey(b)));
    }
    return window.ResearchLibrary.search(list, journalEntries || [], layerTitles, filterState.query);
}

function matchesCollection(report) {
    if (filterState.collection === 'all') return true;
    if (filterState.collection === 'chain') return Boolean(report.chainLayer);

    if (filterState.collection === 'library') return isLibraryReportIncludingBenchmarkOnly(report);

    if (filterState.collection === 'review') return isReviewCandidate(report);

    return true;
}

function isLibraryReportIncludingBenchmarkOnly(report) {
    return !report.chainLayer;
}

function isReviewCandidate(report) {
    return pricesLoadedSuccessfully && Boolean(window.ResearchTracking?.isRerunCandidate(report, pricesByReportId.get(report.id)));
}

// A late response for prices or coverage need not replace focused links,
// expanded disclosures or the live count when their contents are unchanged.
const resultMarkup = new WeakMap();
function setResultMarkup(target, html) {
    if (resultMarkup.get(target) === html) return;
    target.innerHTML = html;
    resultMarkup.set(target, html);
}

const expandedMentions = new Map();
function setMentionResults(journal, html) {
    const query = filterState.query.trim().toLowerCase();
    const previous = journal.dataset.query;
    if (previous === query && resultMarkup.get(journal) === html) return;
    // Remember only groups the reader opened. Keep filtered-out groups so
    // returning to a previous search or removing a filter restores them.
    const opened = expandedMentions.get(previous) || new Set();
    for (const details of journal.querySelectorAll('[data-journal-open]')) {
        if (details.open) opened.add(details.dataset.journalOpen);
        else opened.delete(details.dataset.journalOpen);
    }
    if (opened.size) expandedMentions.set(previous, opened);
    else expandedMentions.delete(previous);

    journal.dataset.query = query;
    journal.hidden = !html;
    setResultMarkup(journal, html);
    for (const details of journal.querySelectorAll('[data-journal-open]')) {
        details.open = Boolean(expandedMentions.get(query)?.has(details.dataset.journalOpen));
    }
}

function renderReports() {
    if (document.getElementById('report-list').hidden) return;
    const grid = document.getElementById('reportsGrid');
    const reviewLabel = document.querySelector('[data-collection="review"]');
    if (reviewLabel && pricesLoadedSuccessfully && !reportsLoadFailed && window.ResearchTracking) {
        reviewLabel.textContent = t('collectionReview') + ' (' + reports.filter(isReviewCandidate).length + '/' + reports.length + ')';
    }
    const table = grid.closest('.report-table-wrap');
    const journal = document.getElementById('updateMatches');
    if (!reportsReady || reportsLoadFailed || (filterState.collection === 'review' && !pricesLoadedSuccessfully)) {
        setMentionResults(journal, '');
        table.hidden = false;
        renderEmptyState(t(!reportsReady ? 'homeLoading' : reportsLoadFailed ? 'loadError' : 'reviewError'));
        return;
    }
    const { direct, topics, mentions } = applyFilters();
    const filtered = ['collection', 'stance', 'layer', 'letter'].some(key => filterState[key] !== 'all');
    document.querySelector('#report-list [data-i18n="listTitle"]').textContent =
        t(filterState.query.trim() ? 'searchTitle' : filtered ? 'filteredTitle' : 'listTitle');
    const count = direct.length + topics.length;
    const updateCount = mentions.reduce((n, group) => n + group.updates.length, 0);
    const searching = Boolean(filterState.query.trim());
    let journalHtml = '';
    if (searching && (updateCount || !journalEntries)) {
        journalHtml = journalEntries
            ? renderUpdateMatches(mentions)
            : `<p role="status">${escapeHtml(t(journalEntries === null ? 'updateError' : 'updateLoading'))}</p>`;
    }
    setMentionResults(journal, journalHtml);
    if (!count && journal.hidden) {
        table.hidden = false;
        renderEmptyState(t('emptyFiltered'));
        return;
    }

    table.hidden = !count;
    const group = (rows, key) => rows.length && searching
        ? `<tr class="library-group"><th colspan="6">${escapeHtml(t(key))} · ${rows.length}</th></tr>`
        : '';
    setResultMarkup(grid, group(direct, 'directMatches') + direct.map(renderReportRow).join('')
        + group(topics, 'topicMatches') + topics.map(renderReportRow).join(''));
    updateVisibleResultCount(count, searching && journalEntries ? updateCount : null, mentions.length);
}

function renderUpdateMatches(groups) {
    const links = groups.map(({ report, updates }) => {
        const ticker = shortTickerText(report.priceSymbol || report.ticker);
        const entries = updates.map(entry => {
            const params = new URLSearchParams({ id: report.id, lang: currentLang, update: entry.id });
            return `<li>
                <a href="/invest/research/reports/view.html?${escapeHtml(params.toString())}#evolution">${escapeHtml(entry.title[currentLang])}</a>
                <small>${escapeHtml(t('updateDates', entry.publishedDate, entry.evidenceDate))}</small>
            </li>`;
        });
        return `<div class="library-mention">
            <a class="mention-company" href="${escapeHtml(reportUrl(report))}">
                <b>${escapeHtml(ticker)}</b> · ${escapeHtml(t('updateCount', updates.length))} <span aria-hidden="true">→</span>
            </a>
            <ul>${entries[0]}</ul>
            ${entries.length > 1 ? `<details data-journal-open="mention:${escapeHtml(report.id)}"><summary>${escapeHtml(t('moreMentions', entries.length - 1))}</summary>
                <ul>${entries.slice(1).join('')}</ul></details>` : ''}
        </div>`;
    }).join('');
    return `<h3>${escapeHtml(t('updateMatches'))}</h3><p>${escapeHtml(t('mentionHint'))}</p>${links}`;
}

function renderReportRow(report) {
    const reportHref = escapeHtml(reportUrl(report));
    const reportTitle = escapeHtml(reportTitleText(report));
    const verdict = verdictsByReportId.get(report.id);
    const price = pricesByReportId.get(report.id);
    const outcome = verdictOutcome(report.stance, verdict?.relativePct);
    const tone = STANCE_TONES[report.stance] || 'neutral';
    return `
        <tr class="report-row rv-tone-${tone}${outcome === 'hit' ? ' rv-hit-row' : outcome === 'miss' ? ' rv-miss-row' : ''}">
            <td class="rt-company">
                <a href="${reportHref}" class="rt-name">${escapeHtml(reportCompanyText(report))}</a>
                <span class="rt-ticker">${escapeHtml(shortTickerText(report.ticker))}</span>
                <span class="rt-title">${reportTitle}</span>
                <a href="${reportHref}#evolution" class="rt-history" aria-label="${escapeHtml(reportCompanyText(report))} · ${escapeHtml(t('evolution'))}">${escapeHtml(t('evolution'))} →</a>
            </td>
            <td class="rt-stance">${renderStanceChip(report)}</td>
            <td class="rt-rel"><span class="rt-mobile-label" aria-hidden="true">${escapeHtml(t('colRelative'))}</span>${verdict ? renderRelBar(verdict.relativePct, verdict.benchmarkSymbol) : `<span class="rt-muted">${escapeHtml(!verdictsLoaded ? '—' : report.chainLayer ? t('notScored') : t('offChainNoScore'))}</span>`}</td>
            <td class="rt-change"><span class="rt-mobile-label" aria-hidden="true">${escapeHtml(t('colChange'))}</span>${renderChangeCell(verdict, price)}</td>
            <td class="rt-layer">${escapeHtml(layerText(report.chainLayer))}</td>
            <td class="rt-updated"><span class="rt-mobile-label" aria-hidden="true">${escapeHtml(t('colUpdated'))}</span><span class="rt-num">${escapeHtml(report.lastUpdate || '')}</span></td>
        </tr>`;
}

function renderStanceChip(report) {
    if (!report.stance) return '';
    const stance = STANCE_LABELS[currentLang]?.[report.stance] || STANCE_LABELS.en[report.stance] || report.stance;
    const conviction = report.conviction
        ? CONVICTION_LABELS[currentLang]?.[report.conviction] || CONVICTION_LABELS.en[report.conviction] || report.conviction
        : '';
    const tone = STANCE_TONES[report.stance] || 'neutral';
    return `<span class="rv-stance-chip rv-tone-${tone}${report.conviction === 'low' ? ' rv-conv-low' : ''}"><span class="rv-chip-dot" aria-hidden="true"></span>${escapeHtml(stance)}${conviction ? `<span class="rv-chip-conv">${escapeHtml(conviction)}</span>` : ''}</span>`;
}

function verdictOutcome(stance, rel) {
    if (typeof rel !== 'number' || !Number.isFinite(rel)) return 'na';
    if (stance === 'bullish' || stance === 'constructive') return rel > 0 ? 'hit' : 'miss';
    if (stance === 'cautious' || stance === 'high-risk-watch' || stance === 'bearish-avoid') return rel < 0 ? 'hit' : 'miss';
    return 'neutral';
}

function renderRelBar(value, benchmark) {
    if (typeof value !== 'number' || !Number.isFinite(value)) return '<span class="rt-muted">—</span>';
    const width = (Math.min(Math.abs(value), 50) / 50 * 50).toFixed(1);
    const delta = formatPercent(value).replace('%', '') + ' ' + t('points');
    return `<span class="rv-relbar" title="${escapeHtml(delta)} vs ${escapeHtml(benchmark || '')}"><span class="rv-relbar-track"><span class="rv-relbar-fill rv-relbar-${value >= 0 ? 'pos' : 'neg'}" style="width:${width}%"></span></span><span class="rv-relbar-value">${escapeHtml(delta)}</span></span><span class="rt-sub">${escapeHtml(benchmark || '')}</span>`;
}

// Scored rows use the ledger window (stanceDate → lastDate) so the price move and the
// relative column describe the same interval; unscored rows fall back to the report
// price basis and say so.
function renderChangeCell(verdict, price) {
    if (typeof verdict?.changePct === 'number') {
        return `<span class="rt-num">${escapeHtml(formatPercent(verdict.changePct))}</span><span class="rt-sub">${escapeHtml(t('sinceStance', t('dateRange', verdict.stanceDate || '—', verdict.lastDate || '—')))}</span>`;
    }
    if (typeof price?.changePct === 'number') {
        return `<span class="rt-num">${escapeHtml(formatPercent(price.changePct))}</span><span class="rt-sub">${escapeHtml(t('sinceBasis', t('dateRange', price.baseDate || '—', price.lastDate || '—')))}</span>`;
    }
    return '<span class="rt-muted">—</span>';
}

function shortTickerText(ticker) {
    const first = String(ticker || '').split('/')[0].trim();
    return (first.includes(':') ? first.split(':').slice(1).join(':') : first).trim() || String(ticker || '');
}

function layerText(layerId) {
    if (!layerId) return t('offChain');
    const title = layerTitles.get(layerId);
    if (!title) return layerId;
    return currentLang === 'en' ? (title.en || title.zh || layerId) : (title.zh || title.en || layerId);
}

function formatPercent(value) {
    if (window.ResearchTracking) return window.ResearchTracking.formatPercent(value).replace(/^-/, '−');
    if (typeof value !== 'number' || !Number.isFinite(value)) return '—';
    const rounded = Math.abs(value) < 0.05 ? 0 : value;
    const sign = rounded < 0 ? '−' : rounded > 0 ? '+' : '';
    return `${sign}${Math.abs(rounded).toFixed(1)}%`;
}

function renderEmptyState(message) {
    const grid = document.getElementById('reportsGrid');
    if (!grid) return;
    setResultMarkup(grid, `<tr><td colspan="6" class="empty-state">${escapeHtml(message)}</td></tr>`);
    updateVisibleResultCount(0);
}

function updateVisibleResultCount(count, updateCount = null, groupCount = 0) {
    const root = document.getElementById('visibleResultCount');
    if (!root) return;
    if (count && groupCount) {
        const reportsLabel = escapeHtml(t('reportMatches', count));
        const updatesLabel = escapeHtml(t('relatedUpdates', groupCount, updateCount));
        setResultMarkup(root, `${reportsLabel} · <a href="#updateMatches">${updatesLabel}</a>`);
    } else {
        const label = groupCount ? t('linkedCount', groupCount, updateCount) :
            t(updateCount === null ? 'visibleCount' : 'reportMatches', count);
        setResultMarkup(root, escapeHtml(label));
    }
}

function syncFilterControls() {
    if (reportsReady && !reportsLoadFailed) {
        if (!reports.some(report => report.chainLayer === filterState.layer)) filterState.layer = 'all';
        if (!reports.some(report => report.stance === filterState.stance)) filterState.stance = 'all';
        if (!reports.some(report => tickerLetter(report) === filterState.letter)) filterState.letter = 'all';
    }
    document.getElementById('reportSearch').value = filterState.query;
    document.getElementById('reportSort').value = filterState.sort;
    renderLayerFilter();
    renderStanceFilters();
    buildLetterStrip();
    syncPressedButtons();
    if ([filterState.collection, filterState.stance, filterState.letter].some(value => value !== 'all')) {
        document.getElementById('libraryOptions').open = true;
    }
}

function restoreFilters() {
    const params = new URLSearchParams(location.search);
    Object.assign(filterState, window.ResearchLibrary.readFilters(params));
    const language = normalizeLanguage(params.get('lang'));
    if (language && language !== currentLang) {
        currentLang = language;
        applyStaticTranslations();
        void loadMarketContext();
    }
    syncFilterControls();
    renderReports();
}

function saveFilters() {
    const url = new URL(location.href);
    window.ResearchLibrary.writeFilters(url.searchParams, filterState);
    window.history.replaceState(window.history.state, '', url);
    renderReports();
}

function renderLayerFilter() {
    const ids = new Set(reports.map(report => report.chainLayer).filter(Boolean));
    // Continue to support filtering with the raw IDs if coverage-map.json fails.
    const layers = [...new Set([...layerTitles.keys(), ...ids])].filter(id => ids.has(id));
    const select = document.getElementById('reportLayer');
    select.innerHTML = `<option value="all">${escapeHtml(t('filterAll'))}</option>` + layers.map(id =>
        `<option value="${escapeHtml(id)}">${escapeHtml(layerText(id))}</option>`
    ).join('');
    select.value = filterState.layer;
}

function renderStanceFilters() {
    const root = document.getElementById('stanceFilters');
    if (!root) return;
    const seen = new Set(reports.map((report) => report.stance));
    const choices = ['all', ...Object.keys(STANCE_SORT).filter((stance) => seen.has(stance))];
    root.innerHTML = choices.map((stance) => {
        const active = stance === filterState.stance;
        const label = stance === 'all' ? t('filterAll') : STANCE_LABELS[currentLang][stance];
        return `<button class="filter-btn${active ? ' active' : ''}" type="button" data-stance-filter="${stance}" aria-pressed="${active}">${escapeHtml(label)}</button>`;
    }).join('');
}

const libraryFilters = { collection: 'collection', stanceFilter: 'stance', letter: 'letter' };

function syncPressedButtons() {
    document.querySelectorAll('#libraryOptions button').forEach(button => {
        const key = Object.keys(libraryFilters).find(name => name in button.dataset);
        if (!key) return;
        const active = button.dataset[key] === filterState[libraryFilters[key]];
        button.classList.toggle('active', active);
        button.setAttribute('aria-pressed', String(active));
    });
}

function setupFilters() {
    document.getElementById('libraryOptions').addEventListener('click', event => {
        const button = event.target.closest('button');
        if (!button) return;
        const key = Object.keys(libraryFilters).find(name => name in button.dataset);
        if (!key) return;
        filterState[libraryFilters[key]] = button.dataset[key];
        syncPressedButtons();
        saveFilters();
    });
    for (const [id, key] of [['reportSort', 'sort'], ['reportLayer', 'layer']]) {
        document.getElementById(id).addEventListener('change', event => {
            filterState[key] = event.target.value;
            saveFilters();
        });
    }
    const input = document.getElementById('reportSearch');
    input.addEventListener('input', () => {
        filterState.query = input.value;
        window.dispatchEvent(new CustomEvent('research:search', { detail: input.value }));
        saveFilters();
    });
    document.getElementById('clearLibraryFilters').addEventListener('click', () => {
        Object.assign(filterState, window.ResearchLibrary.readFilters(new URLSearchParams()));
        syncFilterControls();
        document.getElementById('libraryOptions').open = false;
        saveFilters();
        input.focus();
    });
}

function buildLetterStrip() {
    const strip = document.getElementById('letterStrip');
    if (!strip) return;

    const present = new Set(reports.map(tickerLetter));
    const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
    if (present.has('#')) letters.push('#');

    strip.innerHTML = [
        `<button class="letter-btn${filterState.letter === 'all' ? ' active' : ''}" type="button" data-letter="all">${escapeHtml(t('filterAll'))}</button>`,
        ...letters.map((letter) =>
            `<button class="letter-btn${filterState.letter === letter ? ' active' : ''}" type="button" data-letter="${letter}" ${present.has(letter) ? '' : 'disabled'}>${letter}</button>`)
    ].join('');
}

function bindRowNavigation() {
    document.getElementById('reportsGrid')?.addEventListener('click', (event) => {
        if (event.target.closest('a, button') || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || window.getSelection()?.toString()) return;
        const link = event.target.closest('.report-row')?.querySelector('.rt-name');
        if (link) window.location.assign(link.href);
    });
}

function labels() {
    return I18N[currentLang] || I18N.en;
}

function t(key, ...args) {
    const value = labels()[key];
    return typeof value === 'function' ? value(...args) : value || key;
}

function reportTitleText(report) {
    if (currentLang === 'en') {
        return report.titleEn || reportCompanyText(report) || t('reportFallbackTitle');
    }
    return report.title || report.titleEn || report.company || t('reportFallbackTitle');
}

function reportCompanyText(report) {
    const company = report.company || report.id || '';
    if (currentLang !== 'en' || !containsCjk(company)) return company;
    const title = report.titleEn || '';
    const derived = title.split(' Deep Research Report')[0].trim();
    return derived || report.ticker || report.id || company;
}

function containsCjk(value) {
    return /[\u3400-\u9fff]/u.test(String(value || ''));
}

function reportUrl(report) {
    return withLang(report.file || `/invest/research/reports/view.html?id=${report.id}`);
}

function withLang(url) {
    const [baseAndQuery, hash = ''] = String(url || '').split('#');
    const [base, query = ''] = baseAndQuery.split('?');
    const params = new URLSearchParams(query);
    params.set('lang', currentLang);
    const href = `${base}?${params.toString()}`;
    return hash ? `${href}#${hash}` : href;
}

function applyStaticTranslations() {
    const activeLabels = labels();
    document.documentElement.lang = currentLang === 'zh' ? 'zh-CN' : 'en';
    document.title = activeLabels.documentTitle;
    renderLanguageSwitchUI(currentLang);
    // Preserve this history entry's return link and expanded groups.
    const url = new URL(location.href);
    if (url.searchParams.get('lang') !== currentLang) {
        url.searchParams.set('lang', currentLang);
        window.history.replaceState(window.history.state, '', url);
    }

    document.querySelectorAll('[data-i18n]').forEach((el) => {
        const key = el.dataset.i18n;
        const value = activeLabels[key];
        if (value !== undefined) el.textContent = value;
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
        const value = activeLabels[el.dataset.i18nPlaceholder];
        if (value !== undefined) el.setAttribute('placeholder', value);
    });

    document.querySelectorAll('[data-i18n-aria-label]').forEach((el) => {
        const value = activeLabels[el.dataset.i18nAriaLabel];
        if (value !== undefined) el.setAttribute('aria-label', value);
    });
}

function bindThemeToggle() {
    const button = document.getElementById('researchThemeToggle');
    function renderTheme(dark) {
        document.documentElement.dataset.theme = dark ? 'dark' : 'light';
        document.body.classList.toggle('dark', dark);
        button?.setAttribute('aria-pressed', String(dark));
    }

    button?.addEventListener('click', () => {
        const dark = document.documentElement.dataset.theme !== 'dark';
        try {
            window.localStorage.setItem('pref-theme', dark ? 'dark' : 'light');
        } catch { /* The current page still uses the selected theme. */ }
        renderTheme(dark);
    });
    window.addEventListener('storage', (event) => {
        if (event.key === 'pref-theme' || event.key === null) renderTheme(event.newValue === 'dark');
    });
    renderTheme(document.documentElement.dataset.theme === 'dark');
}

function bindLanguageSwitch() {
    const root = document.getElementById('languageSwitch');
    if (!root) return;
    root.querySelectorAll('.lang-opt').forEach((button) => {
        button.addEventListener('click', () => {
            const nextLang = normalizeLanguage(button.dataset.lang);
            if (!nextLang || nextLang === currentLang) return;
            currentLang = nextLang;
            saveLanguage(currentLang);
            applyStaticTranslations();
            syncFilterControls();
            renderReports();
            loadMarketContext();
        });
    });
}
