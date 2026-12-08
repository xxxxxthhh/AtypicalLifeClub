let reports = [];
let pricesByReportId = new Map();
let verdictsByReportId = new Map();
let verdictsLoaded = false;
let layerTitles = new Map();
let reportsLoadFailed = false;
let pricesLoadedSuccessfully = false;
let currentLang = chooseInitialLanguage();
const REPORTS_DATA_URL = '/invest/research/data/reports.json';
const PRICES_DATA_URL = '/invest/research/data/prices.json';
const CURRENCY_DATA_URL = '/invest/currency/data/historical.json';
const METALS_DATA_URL = '/invest/metals/data/historical.json';
const SIGNALS_DATA_URL = '/invest/research/data/signals.json';
const VERDICTS_DATA_URL = '/invest/research/data/verdicts.json';
const COVERAGE_DATA_URL = '/invest/research/data/coverage-map.json';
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

const COVERAGE_TIER_LABELS = {
    zh: {
        seed: '初览 / Seed',
        lite: '精简 / Lite',
        full: '完整 / Full'
    },
    en: {
        seed: 'Seed',
        lite: 'Lite',
        full: 'Full'
    }
};

const I18N = {
    zh: {
        documentTitle: 'Invest Research | Atypical Life Club',
        shellSubtitle: '公司研究与深度跟踪',
        navBack: '返回 Blog',
        heroTitle: '研报中心',
        heroSubtitle: '先选择阅读路径，再组合筛选当前研究集，同时保留上下文。',
        coverageLink: 'AI 基建覆盖地图 / 研究思路',
        monitoringLink: '全书监控仪表盘',
        ledgerLink: '判断记录',
        reviewsLink: '半年度复盘',
        rssLink: 'RSS 订阅',
        statReports: '研报数量',
        statCompanies: '覆盖公司',
        statUpdated: '最近更新',
        pathNavAria: '研究阅读路径',
        pathChainTitle: '理解产业链',
        pathChainCopy: '沿着 AI 基建层级阅读，并理解每篇报告承担的验证角色。',
        pathBrowseTitle: '浏览公司',
        pathBrowseCopy: '按研究集合与立场筛选最新公司和 ETF 研究。',
        pathRecentTitle: '查看近期变化',
        pathRecentCopy: '检查监控信号、复核候选与跨链验证。',
        listTitle: '全部研究',
        themeToggle: '深色模式',
        metalGold: '黄金',
        metalCopper: '铜',
        visibleCount: (count) => `显示 ${count} 篇报告`,
        collectionLabel: '研究集合',
        collectionAria: '研究集合筛选',
        collectionAll: '全部研究',
        collectionChain: '产业链研究',
        collectionLibrary: '研究资料库',
        collectionReview: '待复核',
        stanceFilterLabel: '立场',
        stanceFilterAria: '按立场筛选研报',
        filterAll: '全部',
        homeLoading: '加载中…',
        homeLinksAria: '研究栏目',
        verdictDrawerAria: '判断卡',
        searchPlaceholder: '搜索代码 / 公司 / 标题',
        searchAria: '搜索研报',
        letterAria: '按代码首字母筛选',
        loadError: '研报元数据加载失败，请稍后重试。',
        emptyFiltered: '当前筛选条件下暂无研报。',
        reportFallbackTitle: '研究报告',
        reportDate: '报告日期',
        updated: '更新',
        readReport: '阅读完整报告',
        noPriceData: '无价格数据',
        priceDataAsOf: (date) => `数据截至 ${date}`,
        sinceReport: (change, date) => `自报告 ${change}（基准 ${date}）`,
        rerunCandidate: '复核候选 / rerun candidate',
        latestSignal: '最新信号',
        colCompany: '公司', colStance: '立场', colRelative: '相对基准', colChange: '期间涨跌', colLayer: '链层', colUpdated: '更新',
        sortLabel: '排序', sortUpdated: '最近更新', sortRelative: '相对表现', sortStance: '立场', sortTicker: '代码',
        breadcrumbAria: '面包屑导航', langSwitchAria: '语言切换',
        offChain: '链外', notScored: '待打分', offChainNoScore: '链外·不打分',
        sinceStance: (date) => `立场日 ${date}`, sinceBasis: (date) => `报告锚点 ${date}`
    },
    en: {
        documentTitle: 'Invest Research | Atypical Life Club',
        shellSubtitle: 'Company Notes & Deep Dives',
        navBack: 'Back to Blog',
        heroTitle: 'Research Center',
        heroSubtitle: 'Choose a reading path, then narrow the current research set without losing context.',
        coverageLink: 'AI Infrastructure Coverage Map',
        monitoringLink: 'Book-Level Monitoring Dashboard',
        ledgerLink: 'Verdict Ledger',
        reviewsLink: 'Semiannual Reviews',
        rssLink: 'RSS Feed',
        statReports: 'Reports',
        statCompanies: 'Companies',
        statUpdated: 'Latest Update',
        pathNavAria: 'Research reading paths',
        pathChainTitle: 'Understand the chain',
        pathChainCopy: 'Follow the AI infrastructure layers and the role each report plays.',
        pathBrowseTitle: 'Browse companies',
        pathBrowseCopy: 'Filter the latest company and ETF research by collection and stance.',
        pathRecentTitle: 'Inspect recent changes',
        pathRecentCopy: 'Review monitoring signals, rerun candidates, and cross-checks.',
        listTitle: 'All research',
        themeToggle: 'Dark mode',
        metalGold: 'Gold',
        metalCopper: 'Copper',
        visibleCount: (count) => `${count} report${count === 1 ? '' : 's'} shown`,
        collectionLabel: 'Collection',
        collectionAria: 'Research collection filter',
        collectionAll: 'All research',
        collectionChain: 'Chain book',
        collectionLibrary: 'Research library',
        collectionReview: 'Review candidates',
        stanceFilterLabel: 'Stance',
        stanceFilterAria: 'Filter reports by stance',
        filterAll: 'All',
        homeLoading: 'Loading…',
        homeLinksAria: 'Research sections',
        verdictDrawerAria: 'Verdict card',
        searchPlaceholder: 'Search ticker / company / title',
        searchAria: 'Search reports',
        letterAria: 'Filter by ticker initial',
        loadError: 'Report metadata failed to load. Please try again later.',
        emptyFiltered: 'No reports match the current filters.',
        reportFallbackTitle: 'Research Report',
        reportDate: 'Report date',
        updated: 'Updated',
        readReport: 'Read full report',
        noPriceData: 'No price data',
        priceDataAsOf: (date) => `Data as of ${date}`,
        sinceReport: (change, date) => `${change} since report (basis ${date})`,
        rerunCandidate: 'Rerun candidate',
        latestSignal: 'Latest signal',
        colCompany: 'Company', colStance: 'Stance', colRelative: 'vs benchmark', colChange: 'Price change', colLayer: 'Layer', colUpdated: 'Updated',
        sortLabel: 'Sort', sortUpdated: 'Latest update', sortRelative: 'Relative performance', sortStance: 'Stance', sortTicker: 'Ticker',
        breadcrumbAria: 'Breadcrumb', langSwitchAria: 'Language switch',
        offChain: 'Off-chain', notScored: 'Awaiting score', offChainNoScore: 'Off-chain · not scored',
        sinceStance: (date) => `stance ${date}`, sinceBasis: (date) => `report basis ${date}`
    }
};

const filterState = {
    collection: 'all',
    stance: 'all',
    letter: 'all',
    query: '',
    sort: 'updated'
};

document.addEventListener('DOMContentLoaded', async () => {
    bindThemeToggle();
    bindLanguageSwitch();
    applyStaticTranslations();
    bindRowNavigation();
    await loadReportsData();
    setupFilters();
    setupSearch();
    buildLetterStrip();
    renderReports();
    updateStats();
    void Promise.all([loadPricesData(), loadVerdictsData(), loadLayerTitles()])
        .then(() => renderReports())
        .catch((error) => console.error('Failed to render reports after price refresh:', error));
    await loadMarketContext();
});

async function loadReportsData() {
    try {
        const response = await fetch(REPORTS_DATA_URL, { cache: 'no-store' });
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }

        const data = await response.json();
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
        const response = await fetch(PRICES_DATA_URL, { cache: 'no-store' });
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }

        const data = await response.json();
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
        const response = await fetch(VERDICTS_DATA_URL, { cache: 'no-store' });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const data = await response.json();
        verdictsByReportId = new Map((data?.entries || []).map((entry) => [entry.reportId, entry]));
        verdictsLoaded = Array.isArray(data?.entries);
    } catch (error) {
        console.warn('Failed to load verdicts:', error);
        verdictsByReportId = new Map();
    }
}

async function loadLayerTitles() {
    try {
        const response = await fetch(COVERAGE_DATA_URL, { cache: 'no-store' });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const data = await response.json();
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
        const [currencyResponse, metalsResponse, signalsResponse] = await Promise.all([
            fetch(CURRENCY_DATA_URL, { cache: 'no-store' }),
            fetch(METALS_DATA_URL, { cache: 'no-store' }),
            fetch(SIGNALS_DATA_URL, { cache: 'no-store' })
        ]);
        if (!currencyResponse.ok || !metalsResponse.ok || !signalsResponse.ok) {
            throw new Error('market context fetch failed');
        }

        const [currency, metals, signals] = await Promise.all([
            currencyResponse.json(),
            metalsResponse.json(),
            signalsResponse.json()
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
    const query = filterState.query.trim().toLowerCase();
    let list = reports.filter((report) => {
        if (!matchesCollection(report)) return false;
        if (filterState.stance !== 'all' && report.stance !== filterState.stance) return false;
        if (filterState.letter !== 'all' && tickerLetter(report) !== filterState.letter) return false;
        if (query) {
            const haystack = [report.ticker, report.company, report.title, report.titleEn, report.id];
            if (!haystack.some((value) => String(value || '').toLowerCase().includes(query))) return false;
        }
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
    return list;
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

function renderReports() {
    const grid = document.getElementById('reportsGrid');
    const reviewLabel = document.querySelector('[data-collection="review"]');
    if (reviewLabel && pricesLoadedSuccessfully && !reportsLoadFailed && window.ResearchTracking) {
        reviewLabel.textContent = t('collectionReview') + ' (' + reports.filter(isReviewCandidate).length + '/' + reports.length + ')';
    }
    if (reportsLoadFailed) {
        renderEmptyState(t('loadError'));
        return;
    }
    const filteredReports = applyFilters();

    if (!filteredReports.length) {
        renderEmptyState(t('emptyFiltered'));
        return;
    }

    grid.innerHTML = filteredReports.map((report) => {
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
            </td>
            <td class="rt-stance">${renderStanceChip(report)}</td>
            <td class="rt-rel">${verdict ? renderRelBar(verdict.relativePct, verdict.benchmarkSymbol) : `<span class="rt-muted">${escapeHtml(!verdictsLoaded ? '—' : report.chainLayer ? t('notScored') : t('offChainNoScore'))}</span>`}</td>
            <td class="rt-change">${renderChangeCell(verdict, price)}</td>
            <td class="rt-layer">${escapeHtml(layerText(report.chainLayer))}</td>
            <td class="rt-updated"><span class="rt-num">${escapeHtml(report.lastUpdate || '')}</span></td>
        </tr>`;
    }).join('');

    updateVisibleResultCount(filteredReports.length);
}

function renderTrackingChips(report) {
    const chips = [renderStanceChip(report), renderTierChip(report), renderPriceChip(report), renderRerunChip(report)].filter(Boolean);
    if (!chips.length) return '';
    return `<div class="report-price-row">${chips.join('')}</div>`;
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
    return `<span class="rv-relbar" title="${escapeHtml(formatPercent(value))} vs ${escapeHtml(benchmark || '')}"><span class="rv-relbar-track"><span class="rv-relbar-fill rv-relbar-${value >= 0 ? 'pos' : 'neg'}" style="width:${width}%"></span></span><span class="rv-relbar-value">${escapeHtml(formatPercent(value))}</span></span><span class="rt-sub">${escapeHtml(benchmark || '')}</span>`;
}

// Scored rows use the ledger window (stanceDate → lastDate) so the price move and the
// relative column describe the same interval; unscored rows fall back to the report
// price basis and say so.
function renderChangeCell(verdict, price) {
    if (typeof verdict?.changePct === 'number') {
        return `<span class="rt-num">${escapeHtml(formatPercent(verdict.changePct))}</span><span class="rt-sub">${escapeHtml(t('sinceStance', verdict.stanceDate || ''))}</span>`;
    }
    if (typeof price?.changePct === 'number') {
        return `<span class="rt-num">${escapeHtml(formatPercent(price.changePct))}</span><span class="rt-sub">${escapeHtml(t('sinceBasis', price.baseDate || ''))}</span>`;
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

function renderTierChip(report) {
    if (!report.chainLayer || !report.coverageTier) return '';
    const label = tierLabel(report.coverageTier);
    if (!label) return '';
    return `<span class="tag price-chip tier-chip">${escapeHtml(label)}</span>`;
}

function renderPriceChip(report) {
    const entry = pricesByReportId.get(report.id);
    if (!entry) return '';
    if (entry.status === 'missing') {
        return `<span class="tag price-chip price-chip-muted">${escapeHtml(t('noPriceData'))}</span>`;
    }

    if (typeof entry.changePct !== 'number' || !entry.baseDate) return '';
    const staleSuffix = entry.status === 'carried-forward' && entry.lastDate
        ? ` · ${t('priceDataAsOf', entry.lastDate)}`
        : '';
    return `<span class="tag price-chip">${escapeHtml(t('sinceReport', formatPercent(entry.changePct), entry.baseDate))}${escapeHtml(staleSuffix)}</span>`;
}

function renderRerunChip(report) {
    if (!pricesLoadedSuccessfully || !window.ResearchTracking) return '';
    if (!window.ResearchTracking.isRerunCandidate(report, pricesByReportId.get(report.id))) return '';
    return `<span class="tag price-chip rerun-chip">${escapeHtml(t('rerunCandidate'))}</span>`;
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
    grid.innerHTML = `<tr><td colspan="6" class="empty-state">${escapeHtml(message)}</td></tr>`;
    updateVisibleResultCount(0);
}

function updateVisibleResultCount(count) {
    const root = document.getElementById('visibleResultCount');
    if (root) root.textContent = t('visibleCount', count);
}

function setupFilters() {
    setupExclusiveFilter('[data-collection]', 'collection', 'collection');
    renderStanceFilters();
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
    setupExclusiveFilter('[data-stance-filter]', 'stance', 'stanceFilter');
}

function setupExclusiveFilter(selector, stateKey, datasetKey) {
    const buttons = document.querySelectorAll(selector);
    buttons.forEach((button) => {
        button.addEventListener('click', () => {
            buttons.forEach((candidate) => {
                const active = candidate === button;
                candidate.classList.toggle('active', active);
                candidate.setAttribute('aria-pressed', active ? 'true' : 'false');
            });
            filterState[stateKey] = button.dataset[datasetKey];
            renderReports();
        });
    });
}

function setupSearch() {
    const sort = document.getElementById('reportSort');
    if (sort) {
        sort.addEventListener('change', () => {
            filterState.sort = sort.value;
            renderReports();
        });
    }
    const input = document.getElementById('reportSearch');
    if (!input) return;
    input.addEventListener('input', () => {
        filterState.query = input.value;
        renderReports();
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

    strip.querySelectorAll('.letter-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
            filterState.letter = btn.dataset.letter;
            strip.querySelectorAll('.letter-btn').forEach((b) => b.classList.toggle('active', b === btn));
            renderReports();
        });
    });
}

function bindRowNavigation() {
    document.getElementById('reportsGrid')?.addEventListener('click', (event) => {
        if (event.target.closest('a, button') || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || window.getSelection()?.toString()) return;
        const link = event.target.closest('.report-row')?.querySelector('.rt-name');
        if (link) window.location.assign(link.href);
    });
}

function updateStats() {
    const reportCountEl = document.getElementById('reportCount');
    const companyCountEl = document.getElementById('companyCount');
    const updateDateEl = document.getElementById('updateDate');
    if (!reportCountEl || !companyCountEl || !updateDateEl) return;

    reportCountEl.textContent = String(reports.length);
    companyCountEl.textContent = String(new Set(reports.map((r) => r.company)).size);

    if (!reports.length) {
        updateDateEl.textContent = '--';
        return;
    }

    const latestDate = reports.reduce((latest, r) => {
        return new Date(r.lastUpdate) > new Date(latest) ? r.lastUpdate : latest;
    }, reports[0].lastUpdate);

    updateDateEl.textContent = latestDate;
}

function labels() {
    return I18N[currentLang] || I18N.en;
}

function t(key, ...args) {
    const value = labels()[key];
    return typeof value === 'function' ? value(...args) : value || key;
}

function tierLabel(tier) {
    return COVERAGE_TIER_LABELS[currentLang]?.[tier] || COVERAGE_TIER_LABELS.en[tier] || tier;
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

function reportSummaryText(report) {
    if (currentLang === 'en') {
        return report.summaryEn || '';
    }
    return report.summary || report.summaryEn || '';
}

function reportTags(report) {
    if (currentLang === 'en') {
        return Array.isArray(report.tagsEn) ? report.tagsEn : [];
    }
    return Array.isArray(report.tags) ? report.tags : [];
}

function reportHighlights(report) {
    if (currentLang === 'en') {
        return Array.isArray(report.highlightsEn) ? report.highlightsEn.slice(0, 2) : [];
    }
    return Array.isArray(report.highlights) ? report.highlights.slice(0, 2) : [];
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
    syncLanguageQuery(currentLang);
    updateLocalizedLinks();

    document.querySelectorAll('[data-i18n]').forEach((el) => {
        const key = el.dataset.i18n;
        const value = activeLabels[key];
        if (!key || value === undefined) return;
        if (el.classList.contains('hero-link')) {
            el.innerHTML = `${escapeHtml(value)} <span class="hero-link-arrow" aria-hidden="true">→</span>`;
        } else {
            el.textContent = value;
        }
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

function updateLocalizedLinks() {
    document.querySelectorAll('[data-lang-href]').forEach((link) => {
        link.setAttribute('href', withLang(link.dataset.langHref));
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
            renderStanceFilters();
            buildLetterStrip();
            renderReports();
            updateStats();
            loadMarketContext();
        });
    });
}