// The journal and library mount independently of market data.
import { bindSections } from './home-navigation.mjs?v=20261213';
import {
    loadResearchData, buildModel, anchorReturn, stanceGroups, isMonotonic, biggestMisses, freshness, watchQueue,
    stripPlotSvg, lineChartSvg, verdictCardHtml, stanceChipHtml, stanceLabel, signedPct, signedPoints, shortTicker,
    loc, esc, ymdMs, todayMs, daysBetween, STANCE_TONE, lastStanceChange, directionOutcome, isRecentChange
} from './research-viz.mjs?v=20261213';

const pickGroup = (groups, ...stances) => stances.map((s) => groups.find((g) => g.stance === s)).find(Boolean);

const TXT = {
    zh: {
        fresh: (f) => '台账截至 <b>' + esc(f.dataAsOf || '—') + '</b>' + (f.ageDays != null ? '（距今 <b>' + f.ageDays + '</b> 天）' : ''),
        scored: (f) => '<b>' + f.scored + '</b> 个链上判断已打分 · <b>' + f.offChain.length + '</b> 份链外报告不参与打分' + (f.unscored.length ? ' · <b>' + f.unscored.length + '</b> 份链上报告待打分' : ''),
        unrated: (f) => '<b>' + f.unrated + '</b>/' + f.monitoringTotal + ' 条监控未评级',
        staleWarn: '价格与台账已超过两周未刷新，下方成绩单反映的是截至该日的状态。',
        kicker: 'RESEARCH · 判断成绩单',
        headline: (g) => {
            const pos = pickGroup(g, 'constructive', 'bullish');
            const cau = pickGroup(g, 'cautious');
            if (pos && cau) return esc(stanceLabel(pos.stance, 'zh')) + '组中位差 <em>' + signedPoints(pos.median, 'zh') + '</em>，' + esc(stanceLabel(cau.stance, 'zh')) + '组 <em>' + signedPoints(cau.median, 'zh') + '</em>';
            return '各立场的相对基准表现';
        },
        sub: (g, mono, n) => n + ' 个在场判断。各自从立场日起算，收益率减去指定基准的收益率，单位为百分点（pp）。' +
            (mono ? g.length + ' 组中位差按立场由高到低排列。' : '各组中位差没有随立场一致递减。'),
        noLedger: '判断台账暂时无法加载，成绩单与相关计数已暂停显示。',
        loadFailed: '研究数据加载失败，请稍后重试。',
        hitLine: (g) => g.filter((x) => x.hits + x.misses > 0).map((x) => stanceLabel(x.stance, 'zh') + ' ' + x.hits + '/' + (x.hits + x.misses) + ' 判对').join(' · '),
        misses: '最大反例',
        legendHit: '实心 = 方向判对', legendMiss: '空心描边 = 方向判错', legendNeutral: '半透明 = 中性不计对错', legendSize: '小点 = 低确信',
        calTitle: '方向命中率',
        calSample: (hits, count) => hits + ' 个判对 · ' + count + ' 个样本',
        calOpen: '在场', calClosed: '已关闭',
        calMethod: '在场与已关闭区间按各自基准比较，排除中性和口径迁移。同一标的可能有多段记录。',
        calMedian: '统一相对 SMH 的中位差',
        calNote: '虚线标示样本扩充',
        watchTitle: '还在跟踪什么',
        watchBreached: '监控越界', watchChange: '判断演变', watchEarnings: '未来 21 天财报',
        pending: '待重新裁定（按规则推断）',
        unlinkedBreaches: (n) => '另有 ' + n + ' 条越界未关联立场触发条件',
        adjudicated: (n) => '另有 ' + n + ' 条已重新裁定',
        noneBreached: '暂无待重新裁定的报告。', noneChange: '近 45 天无改判。', noneEarnings: (d) => '未来 ' + d + ' 天无已知财报日期。',
        earningsStatus: { estimated: '预计', 'issuer-confirmed': '公司已确认', stale: '日期待更新' },
        earningsSession: { 'after-close': '盘后', 'before-open': '盘前' },
        inDays: (n) => n === 0 ? '今天' : n + ' 天后',
        mapTitle: '全书立场地图', mapSub: '一格一家。产业链按 AI 基建层级排列，数值为较基准的收益率差（百分点，pp）。链外单独列示自锚点涨跌。点击查看判断卡。',
        mapPending: '越界待重新裁定', mapUnlinked: '越界未关联立场触发条件', mapChange: '近 45 天改判', offChain: '链外 · 自锚点涨跌', planned: '计划覆盖',
        tileAria: (name, stance, value, scored) => name + '，' + stance + '，' + (scored ? '相对基准 ' : '自锚点涨跌（不参与打分）') + value,
        links: { ledger: '判断台账', monitor: '监控仪表盘', map: '覆盖地图', reviews: '半年度复盘', rss: 'RSS' },
        close: '关闭'
    },
    en: {
        fresh: (f) => 'Ledger as of <b>' + esc(f.dataAsOf || '—') + '</b>' + (f.ageDays != null ? ' (<b>' + f.ageDays + (f.ageDays === 1 ? '</b> day ago)' : '</b> days ago)') : ''),
        scored: (f) => '<b>' + f.scored + '</b> chain calls scored · <b>' + f.offChain.length + '</b> off-chain reports not scored by design' + (f.unscored.length ? ' · <b>' + f.unscored.length + '</b> chain reports awaiting scoring' : ''),
        unrated: (f) => '<b>' + f.unrated + '</b>/' + f.monitoringTotal + ' monitoring items unrated',
        staleWarn: 'Prices and the ledger have not refreshed for over two weeks. The scorecard reflects that date.',
        kicker: 'RESEARCH · VERDICT SCORECARD',
        headline: (g) => {
            const pos = pickGroup(g, 'constructive', 'bullish');
            const cau = pickGroup(g, 'cautious');
            if (pos && cau) return esc(stanceLabel(pos.stance, 'en')) + ' calls: median <em>' + signedPoints(pos.median) + '</em> vs benchmark, ' + esc(stanceLabel(cau.stance, 'en').toLowerCase()) + ' calls: <em>' + signedPoints(cau.median) + '</em>';
            return 'Relative performance by stance';
        },
        sub: (g, mono, n) => n + ' open calls. Returns since each stance date minus the assigned benchmark return, in percentage points (pp). ' +
            (mono ? 'Medians fall in the expected order across all ' + g.length + ' stances.' : 'Group medians do not decrease consistently across stances.'),
        noLedger: 'The verdict ledger could not be loaded. The scorecard and dependent counts are paused.',
        loadFailed: 'Research data could not be loaded. Please try again later.',
        hitLine: (g) => g.filter((x) => x.hits + x.misses > 0).map((x) => stanceLabel(x.stance, 'en') + ' ' + x.hits + '/' + (x.hits + x.misses) + ' right').join(' · '),
        misses: 'Biggest misses',
        legendHit: 'Filled = direction right', legendMiss: 'Hollow outline = direction wrong', legendNeutral: 'Translucent = neutral, not scored', legendSize: 'Small = low conviction',
        calTitle: 'Direction hit rate',
        calSample: (hits, count) => hits + ' correct out of ' + count + ' scored calls',
        calOpen: 'Open', calClosed: 'Closed',
        calMethod: 'Uses assigned benchmarks across open and closed intervals. Excludes neutral calls and migrations. A company may appear more than once.',
        calMedian: 'Median gap vs SMH',
        calNote: 'Dashed lines mark sample expansion',
        watchTitle: 'What to watch',
        watchBreached: 'Breached monitors', watchChange: 'How views changed', watchEarnings: 'Earnings in the next 21 days',
        pending: 'Pending reassessment (inferred)',
        unlinkedBreaches: (n) => n === 1 ? '1 other breach without a linked stance trigger' : n + ' other breaches without linked stance triggers',
        adjudicated: (n) => n + (n === 1 ? ' other breach already reassessed' : ' other breaches already reassessed'),
        noneBreached: 'No reports awaiting reassessment.', noneChange: 'No stance changes in the last 45 days.', noneEarnings: (d) => 'No known earnings dates in the next ' + d + ' days.',
        earningsStatus: { estimated: 'Estimated date', 'issuer-confirmed': 'Company-confirmed', stale: 'Date needs updating' },
        earningsSession: { 'after-close': 'After market close', 'before-open': 'Before market open' },
        inDays: (n) => n === 0 ? 'today' : 'in ' + n + 'd',
        mapTitle: 'Book stance map', mapSub: 'One tile per company. Chain rows show the gap vs each benchmark in percentage points. The off-chain row shows price changes since each anchor. Open a tile for the verdict card.',
        mapPending: 'Breach awaiting reassessment', mapUnlinked: 'Breach without a linked stance trigger', mapChange: 'Stance changed in the last 45 days', offChain: 'Off-chain · Price change since anchor', planned: 'Planned',
        tileAria: (name, stance, value, scored) => name + ', ' + stance + ', ' + (scored ? 'relative to benchmark ' : 'price change since anchor (not scored) ') + value,
        links: { ledger: 'Verdict ledger', monitor: 'Monitoring', map: 'Coverage map', reviews: 'Semiannual reviews', rss: 'RSS' },
        close: 'Close'
    }
};

const EARNINGS_DAYS = 21;
const lang = () => (document.documentElement.lang || '').startsWith('zh') ? 'zh' : 'en';
const reportHref = (id, l) => '/invest/research/reports/view.html?id=' + encodeURIComponent(id) + '&lang=' + l;
const withLang = (path, l) => path + (path.includes('?') ? '&' : '?') + 'lang=' + l;

let model = null;

function companyName(report, l) {
    if (!report) return '';
    const c = report.company || report.id;
    if (l === 'en' && /[\u3400-\u9fff]/u.test(c)) return shortTicker(report.ticker) || c;
    return c;
}

function tickerOf(reportId) {
    const r = model.reportById.get(reportId);
    return r ? shortTicker(r.priceSymbol || r.ticker) : reportId;
}

function renderStatus(l) {
    const root = document.getElementById('homeStatus');
    if (!root) return;
    const f = freshness(model);
    const T = TXT[l];
    if (!model.verdictsAvailable) {
        root.className = 'home-status is-stale';
        root.innerHTML = '<span class="hs-warn">' + esc(T.noLedger) + '</span><span class="hs-item">' + T.unrated(f) + '</span>';
        return;
    }
    const stale = f.ageDays != null && f.ageDays > 14;
    root.className = 'home-status' + (stale ? ' is-stale' : '');
    root.innerHTML =
        '<span class="hs-item hs-date">' + T.fresh(f) + '</span>' +
        '<span class="hs-item">' + T.scored(f) + '</span>' +
        '<span class="hs-item">' + T.unrated(f) + '</span>' +
        (stale ? '<span class="hs-warn">' + esc(T.staleWarn) + '</span>' : '');
}

function renderHero(l) {
    const T = TXT[l];
    document.getElementById('skipPlot').hidden = !model.verdictsAvailable;
    document.getElementById('scoreRows').hidden = !model.verdictsAvailable;
    if (!model.verdictsAvailable) {
        const head0 = document.getElementById('homeHeadline');
        const plot0 = document.getElementById('homeScorecard');
        if (head0) head0.textContent = l === 'en' ? 'Research Center' : '研究中心';
        if (plot0) plot0.innerHTML = '<p class="rv-muted">' + esc(T.noLedger) + '</p>';
        const sub0 = document.getElementById('homeSub');
        if (sub0) sub0.textContent = '';
        return;
    }
    const groups = stanceGroups(model.verdictEntries);
    const mono = isMonotonic(groups);
    const misses = biggestMisses(model.verdictEntries, 3);
    const head = document.getElementById('homeHeadline');
    const sub = document.getElementById('homeSub');
    const kicker = document.getElementById('homeKicker');
    if (kicker) kicker.textContent = T.kicker;
    if (head) head.innerHTML = T.headline(groups);
    if (sub) sub.textContent = T.sub(groups, mono, model.verdictEntries.length);
    renderPlot(groups, misses, l);
    renderRows(groups, l);
}

function renderPlot(groups, misses, l) {
    const T = TXT[l];
    const plot = document.getElementById('homeScorecard');
    const compact = plot.clientWidth < 520;
    plot.dataset.compact = String(compact);
    const chart = stripPlotSvg(groups, {
        lang: l, compact, reportIds: true,
        href: e => reportHref(e.reportId, l),
        label: e => tickerOf(e.reportId),
        highlight: misses.map(m => m.reportId)
    });
    const legends = [['hit', T.legendHit], ['miss', T.legendMiss], ['neutral', T.legendNeutral], ['small', T.legendSize]];
    const distribution = chart + '<div class="hs-legend">' + legends.map(([key, label]) =>
        `<span><i class="lg lg-${key}"></i>${esc(label)}</span>`).join('') + '</div>';
    const outliers = misses.map(m => `<a href="${esc(reportHref(m.reportId, l))}#evolution">
        ${esc(tickerOf(m.reportId))} <span class="rv-muted">${esc(stanceLabel(m.stance, l, true))}</span> ${signedPoints(m.relativePct, l)}</a>`);
    plot.innerHTML = (compact ? medianBars(groups, l) +
        `<details><summary>${l === 'zh' ? '展开全部散点与反例' : 'Explore the full distribution'}</summary>${distribution}</details>`
        : distribution) +
        `<div class="hs-facts"><span class="hs-hitline">${esc(T.hitLine(groups))}</span>
        ${outliers.length ? `<span class="hs-misses">${esc(T.misses)} · ${outliers.join(' · ')}</span>` : ''}</div>`;
}

// A readable alternative to small, adjacent points. Keep the same zero line for all groups.
function medianBars(groups, l) {
    const bound = Math.max(5, ...groups.map(g => Math.ceil(Math.abs(g.median) / 5) * 5));
    const rows = groups.map(g => {
        const width = Math.abs(g.median) * 50 / bound;
        const left = g.median < 0 ? 50 - width : 50;
        return `<div class="hs-bar rv-tone-${STANCE_TONE[g.stance]}">
            <span>${esc(stanceLabel(g.stance, l, true))} <small>n=${g.n}</small></span>
            <span class="hs-track" aria-hidden="true">${width ? `<i style="left:${left}%;width:${width}%"></i>` : ''}</span>
            <b>${signedPoints(g.median)}</b></div>`;
    });
    return `<div class="hs-bars"><strong>${l === 'zh' ? '各组中位差' : 'Median gap by stance'}</strong>${rows.join('')}
        <div class="hs-bar" aria-hidden="true"><div class="hs-axis"><span>−${bound}</span><span>0</span><span>+${bound}</span></div></div></div>`;
}

function renderRows(groups, l) {
    const entries = groups.flatMap(g => g.entries).sort((a,b) => b.relativePct - a.relativePct);
    const root = document.getElementById('scoreRows');
    root.innerHTML = `<summary>${l === 'zh' ? '逐项查看立场日、基准与表现' : 'See dates, benchmarks and individual gaps'} · ${entries.length}</summary>
        <ul>${entries.map(e => `<li><a href="${esc(reportHref(e.reportId, l))}" data-report-id="${esc(e.reportId)}" aria-haspopup="dialog">
            <strong>${esc(tickerOf(e.reportId))}</strong><span>${esc(stanceLabel(e.stance, l))}</span>
            <small>${esc(e.stanceDate)} · ${esc(e.benchmarkSymbol)}</small><b>${signedPoints(e.relativePct, l)}</b></a></li>`).join('')}</ul>`;
}


function renderCalibration(l) {
    const root = document.getElementById('homeCalibration');
    if (!root) return;
    root.hidden = !model.verdictsAvailable;
    if (root.hidden) return;
    const T = TXT[l];
    const score = (entries, stanceKey) => {
        const groups = stanceGroups(entries.filter((e) => e.migration !== true), stanceKey);
        return groups.reduce((total, g) => ({ hits: total.hits + g.hits, count: total.count + g.hits + g.misses }), { hits: 0, count: 0 });
    };
    const open = score(model.verdictEntries, 'stance');
    const closed = score(model.closed, 'fromStance');
    const hits = open.hits + closed.hits;
    const count = open.count + closed.count;
    const rate = count ? Math.round(hits / count * 100) + '%' : '—';
    const sampleRow = (label, result) => '<div><dt>' + esc(label) + '</dt><dd>' + result.hits + '/' + result.count + '</dd></div>';
    const hist = model.calibration.filter((h) => Number.isFinite(ymdMs(h.date)) && Number.isFinite(h.medianRelativePct));
    root.innerHTML =
        '<h2 class="hc-title"><span class="hc-title-label">' + esc(T.calTitle) + '</span> <span class="hc-rate">' + rate + '</span></h2>' +
        '<p class="hc-sample">' + esc(T.calSample(hits, count)) + '</p>' +
        '<dl class="hc-breakdown">' + sampleRow(T.calOpen, open) + sampleRow(T.calClosed, closed) + '</dl>' +
        '<p class="hc-note">' + esc(T.calMethod) + '</p>' +
        (hist.length ? renderSmhHistory(hist, T) : '');
}

function renderSmhHistory(hist, T) {
    const expand = hist.slice(1).flatMap((h, i) => h.scoredCount - hist[i].scoredCount >= 10
        ? [{ date: h.date, from: hist[i].scoredCount, to: h.scoredCount }] : []);
    const values = hist.map((h) => ({ t: ymdMs(h.date), v: h.medianRelativePct }));
    const min = Math.min(0, ...values.map((p) => p.v));
    const max = Math.max(0, ...values.map((p) => p.v));
    const step = max - min > 20 ? 10 : 5;
    const lo = Math.floor(min / step) * step;
    const hi = Math.ceil(max / step) * step;
    const yTicks = Array.from({ length: (hi - lo) / step + 1 }, (_, i) => lo + i * step);
    const chart = lineChartSvg([{ className: 'rv-s-a', label: T.calMedian, values }], {
        width: 320, height: 105, refLine: 0, yDomain: [lo, hi], yTicks,
        yFormat: (v) => signedPoints(v, 'en', 0), ariaLabel: T.calMedian, breaks: expand.map((h) => ymdMs(h.date))
    });
    return '<div class="hc-history"><h3>' + esc(T.calMedian) + '</h3><strong>' + signedPoints(hist.at(-1).medianRelativePct, lang()) + '</strong>' + chart +
        '<p class="hc-note">' + esc(hist.at(-1).date) + ' · ' + esc(hist.at(-1).scoredCount) +
        (lang() === 'zh' ? ' 段，含中性，不含迁移。' : ' intervals, including neutral calls and excluding migrations.') + '</p>' +
        (expand.length ? '<p class="hc-note">' + esc(T.calNote) + '<br>' + expand.map((h) => esc(h.date) + ' (' + h.from + ' → ' + h.to + ')').join(' · ') + '</p>' : '') + '</div>';
}

function breachItems(all, l, source) {
    const T = TXT[l];
    const tracking = window.ResearchTracking;
    const breached = all.filter((item) => item.kind === 'breached');
    // Ask the ledger rule about each reading so a decision for one monitor cannot
    // mask another pending monitor on the same report. Group them for display below.
    const candidates = breached.filter((breach) => !breach.adjudicated && breach.sides.length);
    const key = (reportId, itemId) => JSON.stringify([reportId, itemId]);
    const watchRows = tracking?.buildTriggerWatchRows(candidates.map((breach) => ({
        ...breach.report, monitoring: [breach.item]
    })), undefined, source.data.triggerDuties) || [];
    const rowsByReading = new Map(watchRows.map((row) => [key(row.reportId, row.items[0].id), row]));
    const pending = [];
    const unlinked = [];
    const resolved = [];
    for (const breach of breached) {
        const row = rowsByReading.get(key(breach.report.id, breach.item.id));
        const label = tracking?.triggerDutyLabel(row?.duty, l);
        if (breach.adjudicated || row?.duty?.status === 'owner_maintained') {
            resolved.push({ ...breach, label });
        } else if (!breach.sides.length) {
            unlinked.push(breach);
        } else if (row || !tracking) {
            const unavailable = l === 'zh' ? '复核规则暂不可用' : 'Review rules unavailable';
            pending.push({ ...breach, label: tracking ? label || T.pending : unavailable });
        }
    }
    return { pending, unlinked, resolved };
}

function renderWatch(l, all, { pending, unlinked, resolved }, now, calendarReady) {
    const root = document.getElementById('homeWatch');
    if (!root) return;
    const T = TXT[l];
    const showResolved = root.querySelector('.hw-resolved')?.open;
    const list = (rows) => '<ul>' + rows.join('') + '</ul>';
    const col = (title, cls, rows, empty, footer = '') => '<div class="hw-col ' + cls + '"><h3>' + esc(title) + ' <span class="hw-count">' + rows.length + '</span></h3>' +
        (rows.length ? list(rows) : '<p class="hw-empty">' + esc(empty) + '</p>') + footer + '</div>';
    const tickerLink = (r) => '<a class="hw-ticker" href="' + esc(reportHref(r.id, l)) + '">' + esc(shortTicker(r.priceSymbol || r.ticker)) + '</a>';
    const head = (r) => tickerLink(r) + stanceChipHtml(r.stance, null, l, { short: true });
    const breachRows = (breaches) => {
        const byReport = new Map();
        for (const breach of breaches) {
            if (!byReport.has(breach.report.id)) byReport.set(breach.report.id, []);
            byReport.get(breach.report.id).push(breach);
        }
        return [...byReport.values()].map((items) => '<li><div class="hw-line">' + head(items[0].report) + '</div>' +
            items.map(({ item, label }) => '<p>' + esc(loc(item.metric, l) || item.id) + '</p><div class="hw-breach-meta"><span class="hw-date">' + esc(item.readingAsOf) + '</span>' +
                (label ? '<span class="hw-badge">' + esc(label) + '</span>' : '') + '</div>').join('') + '</li>');
    };
    const unlinkedReports = new Map(unlinked.map(({ report }) => [report.id, report]));
    const unlinkedNote = unlinked.length ? '<p class="hw-unlinked">' + esc(T.unlinkedBreaches(unlinked.length)) + ' · ' +
        [...unlinkedReports.values()].map(tickerLink).join(' · ') + '</p>' : '';
    const resolvedDetails = resolved.length ? '<details class="hw-resolved"' + (showResolved ? ' open' : '') + '><summary>' + esc(T.adjudicated(resolved.length)) + '</summary>' + list(breachRows(resolved)) + '</details>' : '';
    const earnings = all.filter((i) => i.kind === 'earnings').map((i) => {
        const { expectedDate, session, status } = i.earnings;
        const n = daysBetween(now, ymdMs(expectedDate));
        const date = [expectedDate, T.earningsSession[session], T.earningsStatus[status]].filter(Boolean).join(' · ');
        return '<li><div class="hw-line">' + head(i.report) + '<span class="hw-when">' + esc(T.inDays(n)) + '</span></div>' +
            '<span class="hw-date">' + esc(date) + '</span></li>';
    });
    root.innerHTML = '<div class="home-section-head"><h2>' + esc(T.watchTitle) + '</h2></div><div class="hw-grid">' +
        col(T.watchBreached, 'hw-breached', breachRows(pending), T.noneBreached, unlinkedNote + resolvedDetails) +
        col(T.watchEarnings, 'hw-earnings', earnings, calendarReady ? T.noneEarnings(EARNINGS_DAYS) :
            (l === 'zh' ? '财报日历暂时不可用。' : 'Earnings calendar unavailable.')) +
        '<a class="home-more" href="/invest/research/monitoring-dashboard.html?lang=' + l + '#breachHeading">' + esc(T.links.monitor) + ' →</a></div>';
}

function renderMap(l, pendingReportIds, unlinkedReportIds) {
    const root = document.getElementById('homeMap');
    if (!root) return;
    const T = TXT[l];
    const byLayer = new Map();
    for (const r of model.current) {
        if (!r.stance) continue;
        const key = r.chainLayer || '__off';
        if (!byLayer.has(key)) byLayer.set(key, []);
        byLayer.get(key).push(r);
    }
    const layerRows = model.layers.map((layer) => ({ id: layer.id, title: loc(layer.title, l), reports: byLayer.get(layer.id) || [] }))
        .filter((row) => row.reports.length || model.planned.some((p) => p.layer === row.id || p.chainLayer === row.id));
    const missing = [...byLayer].filter(([id]) => id !== '__off' && !layerRows.some(row => row.id === id));
    for (const [id, reports] of missing) layerRows.push({ id, title: id, reports });
    const fallback = l === 'zh' ? '部分产业层名称暂不可用，已显示报告中的层级代码。' :
        'Some layer names are unavailable. Showing the layer codes from the reports.';
    if (byLayer.has('__off')) layerRows.push({ id: '__off', title: T.offChain, reports: byLayer.get('__off') });
    const tile = (r) => {
        const v = model.verdictById.get(r.id);
        const value = r.chainLayer ? v?.relativePct : anchorReturn(r, model);
        const outcome = r.chainLayer ? directionOutcome(r.stance, value) : 'na';
        const pending = pendingReportIds.has(r.id);
        const unlinked = unlinkedReportIds.has(r.id);
        const breachLabel = pending ? T.mapPending : unlinked ? T.mapUnlinked : '';
        const recent = isRecentChange(lastStanceChange(r));
        const tone = STANCE_TONE[r.stance] || 'neutral';
        const valueText = r.chainLayer ? signedPoints(value) : signedPct(value);
        const tileLabel = [T.tileAria(companyName(r, l), stanceLabel(r.stance, l), r.chainLayer ? signedPoints(value, l) : signedPct(value), Boolean(r.chainLayer)),
            breachLabel, recent && T.mapChange].filter(Boolean).join(' · ');
        return '<a class="hm-tile rv-tone-' + tone + ' hm-' + outcome + (r.conviction === 'low' ? ' hm-low' : '') + '" href="' + esc(reportHref(r.id, l)) + '" data-report-id="' + esc(r.id) + '" aria-haspopup="dialog" aria-label="' + esc(tileLabel) + '">' +
            '<span class="hm-ticker">' + esc(shortTicker(r.priceSymbol || r.ticker)) + '</span>' +
            '<span class="hm-value">' + valueText + ' <span class="hm-stance">' + esc(stanceLabel(r.stance, l, true)) + '</span></span>' +
            ((breachLabel || recent) ? '<span class="hm-badges">' +
                (breachLabel ? '<i class="hm-b-breach" role="img" aria-label="' + esc(breachLabel) + '">' + (pending ? '▲' : '△') + '</i>' : '') +
                (recent ? '<i class="hm-b-change" role="img" aria-label="' + esc(T.mapChange) + '">◆</i>' : '') + '</span>' : '') +
            '</a>';
    };
    const order = { bullish: 0, constructive: 1, 'neutral-watch': 2, cautious: 3, 'high-risk-watch': 4, 'bearish-avoid': 5 };
    root.innerHTML = '<div class="home-section-head"><h2>' + esc(T.mapTitle) + '</h2><a class="home-more" href="' + esc(withLang('/invest/research/coverage-map.html', l)) + '">' + esc(T.links.map) + ' →</a></div>' +
        '<p class="home-section-sub">' + esc(T.mapSub) + '</p>' +
        (missing.length ? '<p class="hs-warn" role="status">' + fallback + '</p>' : '') +
        '<div class="hm-legend">' + ['constructive', 'neutral-watch', 'cautious', 'bearish-avoid'].map((s) => stanceChipHtml(s, null, l)).join('') +
        '<span class="rv-muted">▲ ' + esc(T.mapPending) + '</span><span class="rv-muted">△ ' + esc(T.mapUnlinked) + '</span><span class="rv-muted">◆ ' + esc(T.mapChange) + '</span></div>' +
        '<div class="hm-rows">' + layerRows.map((row) => {
            const planned = model.planned.filter((p) => (p.layer || p.chainLayer) === row.id);
            const reports = [...row.reports].sort((a, b) => (order[a.stance] ?? 9) - (order[b.stance] ?? 9) || String(a.ticker).localeCompare(String(b.ticker)));
            return '<div class="hm-row' + (row.id === '__off' ? ' hm-row-off-chain' : '') + '"><div class="hm-row-label">' + esc(row.title) + ' <span class="rv-muted">' + reports.length + '</span></div><div class="hm-tiles">' +
                reports.map(tile).join('') +
                planned.map((p) => '<span class="hm-tile hm-planned" title="' + esc(loc(p.label || p.title, l)) + '"><span class="hm-ticker">' + esc(p.ticker || loc(p.title, l) || '?') + '</span><span class="hm-value">' + esc(T.planned) + '</span></span>').join('') +
                '</div></div>';
        }).join('') + '</div>';
}

function openDrawer(reportId, l) {
    const dialog = document.getElementById('verdictDrawer');
    const report = model.reportById.get(reportId);
    if (!dialog || !report || typeof dialog.showModal !== 'function') return false;
    dialog.innerHTML = '<div class="vd-head"><div><div class="vd-company">' + esc(companyName(report, l)) + ' <span class="rv-muted">' + esc(report.ticker || '') + '</span></div>' +
        '<div class="vd-title">' + esc(l === 'en' ? (report.titleEn || report.title) : report.title) + '</div></div>' +
        '<button type="button" class="vd-close" aria-label="' + esc(TXT[l].close) + '">×</button></div>' +
        verdictCardHtml(report, model, l, { reportHref: reportHref(report.id, l), enhanced: true });
    dialog.querySelector('.vd-close').addEventListener('click', () => dialog.close());
    dialog.showModal();
    return true;
}

function renderLinks(l) {
    const L = TXT[l].links;
    const zh = l === 'zh';
    const map = document.getElementById('libraryMap');
    map.textContent = L.map + ' →';
    map.href = withLang('/invest/research/coverage-map.html', l);
    const root = document.getElementById('homeLinks');
    root.setAttribute('aria-label', zh ? '研究工具与站点链接' : 'Research tools and site links');
    root.innerHTML = [
        ['/invest/research/verdict-ledger.html', L.ledger], ['/invest/research/monitoring-dashboard.html', L.monitor],
        ['/invest/research/coverage-map.html', L.map], ['/invest/research/reviews/', L.reviews],
        ['/invest/currency/', zh ? '汇率' : 'Currency'], ['/invest/metals/', zh ? '金属' : 'Metals']
    ].map(([href, label]) => `<a href="${esc(withLang(href,l))}">${esc(label)} ↗</a>`).join('') +
        '<a href="/invest/research/feed.xml">RSS</a><a href="/">' + (zh ? '返回博客' : 'Blog') + '</a>';
}

function renderChanges(items, l) {
    const T = TXT[l];
    const root = document.getElementById('homeChanges');
    const rows = items.map(({ report, change }) => {
        const ticker = shortTicker(report.priceSymbol || report.ticker);
        return `<li><a href="${esc(reportHref(report.id, l))}#changes">
            <span class="change-name"><b>${esc(ticker)}</b> ${esc(companyName(report, l))}</span>
            <time>${esc(change.to.date)}</time>
            <span class="change-pair">${stanceChipHtml(change.from.stance, null, l, {short:true})} →
            ${stanceChipHtml(change.to.stance, null, l, {short:true})}</span>
            <span class="change-cta">${l === 'zh' ? '看历程' : 'History'} →</span></a></li>`;
    });
    root.innerHTML = `<div class="home-section-head"><h2 id="changesHeading">${T.watchChange}</h2>
        <span>${l === 'zh' ? '近 45 天改判' : 'Changes in 45 days'} · ${items.length}</span></div>
        ${rows.length ? '<ul>' + rows.slice(0, 3).join('') + '</ul>' : `<p>${T.noneChange}</p>`}
        ${rows.length > 3 ? `<details><summary>${l === 'zh' ? '其他改判' : 'More changes'} · ${rows.length - 3}</summary>
        <ul>${rows.slice(3).join('')}</ul></details>` : ''}`;
}

function renderSection(view) {
    const l = lang();
    renderLinks(l);
    if (view === 'news') {
        loadResearchData(['reports', 'earnings', 'triggerDuties']).then(data => {
            if (!Array.isArray(data.reports)) {
                document.getElementById('homeWatch').textContent = TXT[lang()].loadFailed;
                return;
            }
            const news = buildModel(data);
            const now = todayMs();
            const queue = watchQueue(news, { limit: Infinity, earningsDays: EARNINGS_DAYS, now });
            renderWatch(lang(), queue, breachItems(queue, lang(), news), now, Boolean(data.earnings?.entries));
            renderChanges(queue.filter(i => i.kind === 'stance-change'), lang());
        });
    } else if (view === 'library') {
        window.dispatchEvent(new Event('research:library'));
    } else if (view === 'score') {
        // Calibration history and the interactive plot are not required to read a story.
        loadResearchData(['reports', 'verdicts', 'prices', 'calibration', 'earnings', 'coverage', 'triggerDuties']).then(data => {
            if (!Array.isArray(data.reports)) {
                document.getElementById('homeScorecard').textContent = TXT[lang()].loadFailed;
                return;
            }
            model = buildModel(data);
            renderStatus(lang());
            renderHero(lang());
            renderCalibration(lang());
            const queue = watchQueue(model, {limit: Infinity});
            const breaches = breachItems(queue, lang(), model);
            const ids = rows => new Set(rows.map(({report}) => report.id));
            renderMap(lang(), ids(breaches.pending), ids(breaches.unlinked));
            if (['#homeMap', '#homeScorecard', '#scoreRows'].includes(location.hash)) {
                document.querySelector(location.hash)?.scrollIntoView();
            }
        });
    }
}

bindSections(lang, renderSection);
const plot = document.getElementById('homeScorecard');
new ResizeObserver(() => {
    if (model && plot.clientWidth && plot.dataset.compact !== String(plot.clientWidth < 520)) renderHero(lang());
}).observe(plot);
document.getElementById('skipPlot').addEventListener('click', event => {
    event.preventDefault();
    const rows = document.getElementById('scoreRows');
    rows.open = true;
    rows.querySelector('summary')?.focus();
});
document.addEventListener('click', event => {
    const link = event.target.closest('.hm-tile[data-report-id], .home-scorecard .rv-strip a[data-report-id], #scoreRows a[data-report-id]');
    if (!link || event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    if (openDrawer(link.dataset.reportId, lang())) event.preventDefault();
});
const dialog = document.getElementById('verdictDrawer');
dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
