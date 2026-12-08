// Research index dashboard (research-hub v8): freshness, verdict scorecard,
// calibration, attention queue and the book-wide stance map.
import {
    loadResearchData, buildModel, anchorReturn, stanceGroups, isMonotonic, biggestMisses, freshness, watchQueue,
    stripPlotSvg, lineChartSvg, verdictCardHtml, stanceChipHtml, stanceLabel, signedPct, shortTicker,
    loc, esc, ymdMs, todayMs, daysBetween, STANCE_TONE, lastStanceChange, directionOutcome, isRecentChange
} from './research-viz.mjs';

const pickGroup = (groups, ...stances) => stances.map((s) => groups.find((g) => g.stance === s)).find(Boolean);

const TXT = {
    zh: {
        fresh: (f) => '数据截至 <b>' + esc(f.dataAsOf || '—') + '</b>' + (f.ageDays != null ? '（距今 <b>' + f.ageDays + '</b> 天）' : ''),
        scored: (f) => '<b>' + f.scored + '</b> 个链上判断已打分 · <b>' + f.offChain.length + '</b> 份链外报告不参与打分' + (f.unscored.length ? ' · <b>' + f.unscored.length + '</b> 份链上报告待打分' : ''),
        unrated: (f) => '<b>' + f.unrated + '</b>/' + f.monitoringTotal + ' 条监控未评级',
        staleWarn: '价格与台账已超过两周未刷新，下方成绩单反映的是截至该日的状态。',
        kicker: 'RESEARCH · 判断成绩单',
        headline: (g) => {
            const pos = pickGroup(g, 'constructive', 'bullish');
            const cau = pickGroup(g, 'cautious');
            if (pos && cau) return esc(stanceLabel(pos.stance, 'zh')) + '判断中位相对基准 <em>' + signedPct(pos.median) + '</em>，' + esc(stanceLabel(cau.stance, 'zh')) + '判断 <em>' + signedPct(cau.median) + '</em>';
            return '各立场的相对基准表现';
        },
        sub: (g, mono, n) => n + ' 个在场判断，按立场分行；每个点是一家公司自立场日以来相对其基准的表现。' +
            (mono ? g.length + ' 档立场的中位数按预期方向单调排列。' : '各档中位数尚未呈现单调排序。'),
        noLedger: '判断台账暂时无法加载，成绩单与相关计数已暂停显示。',
        loadFailed: '研究数据加载失败，请稍后重试。',
        hitLine: (g) => g.filter((x) => x.hits + x.misses > 0).map((x) => stanceLabel(x.stance, 'zh') + ' ' + x.hits + '/' + (x.hits + x.misses) + ' 判对').join(' · '),
        misses: '最大反例',
        legendHit: '实心 = 方向判对', legendMiss: '空心描边 = 方向判错', legendNeutral: '半透明 = 中性不计对错', legendSize: '小点 = 低确信',
        calTitle: '方向命中率',
        calSample: (hits, count) => hits + ' 个判对 · ' + count + ' 个样本',
        calOpen: '在场', calClosed: '已关闭',
        calMethod: '按各报告指定基准判定方向，排除中性与迁移区间。',
        calMedian: '全书相对 SMH 的中位表现',
        calNote: '虚线标示样本扩充',
        watchTitle: '现在该看什么',
        watchBreached: '监控越界', watchChange: '近期改判', watchEarnings: '即将财报',
        pending: '待重新裁定（按规则推断）',
        unlinkedBreaches: (n) => '另有 ' + n + ' 条越界未关联立场触发条件',
        adjudicated: (n) => '另有 ' + n + ' 条已重新裁定',
        noneBreached: '暂无待重新裁定的报告。', noneChange: '近 45 天无改判。', noneEarnings: (d) => '未来 ' + d + ' 天无已知财报日期。',
        earningsStatus: { estimated: '预计', 'issuer-confirmed': '公司已确认', stale: '日期待更新' },
        earningsSession: { 'after-close': '盘后', 'before-open': '盘前' },
        inDays: (n) => n === 0 ? '今天' : n + ' 天后',
        mapTitle: '全书立场地图', mapSub: '一格一家。链上按 AI 基建层级排列，数字为相对基准表现。链外单独列示自锚点涨跌。点击查看判断卡。',
        mapPending: '越界待重新裁定', mapUnlinked: '越界未关联立场触发条件', mapChange: '近 45 天改判', offChain: '链外 · 自锚点涨跌', planned: '计划覆盖',
        tileAria: (name, stance, value, scored) => name + '，' + stance + '，' + (scored ? '相对基准 ' : '自锚点涨跌（不参与打分）') + value,
        links: { ledger: '判断台账', monitor: '监控仪表盘', map: '覆盖地图', reviews: '半年度复盘', rss: 'RSS' },
        close: '关闭'
    },
    en: {
        fresh: (f) => 'Data as of <b>' + esc(f.dataAsOf || '—') + '</b>' + (f.ageDays != null ? ' (<b>' + f.ageDays + '</b> days ago)' : ''),
        scored: (f) => '<b>' + f.scored + '</b> chain calls scored · <b>' + f.offChain.length + '</b> off-chain reports not scored by design' + (f.unscored.length ? ' · <b>' + f.unscored.length + '</b> chain reports awaiting scoring' : ''),
        unrated: (f) => '<b>' + f.unrated + '</b>/' + f.monitoringTotal + ' monitoring items unrated',
        staleWarn: 'Prices and the ledger have not refreshed for over two weeks; the scorecard reflects that date.',
        kicker: 'RESEARCH · VERDICT SCORECARD',
        headline: (g) => {
            const pos = pickGroup(g, 'constructive', 'bullish');
            const cau = pickGroup(g, 'cautious');
            if (pos && cau) return esc(stanceLabel(pos.stance, 'en')) + ' calls: median <em>' + signedPct(pos.median) + '</em> vs benchmark; ' + esc(stanceLabel(cau.stance, 'en').toLowerCase()) + ' calls: <em>' + signedPct(cau.median) + '</em>';
            return 'Relative performance by stance';
        },
        sub: (g, mono, n) => n + ' open calls, one lane per stance; each dot is a company\'s move relative to its benchmark since the stance date. ' +
            (mono ? 'Medians fall in the expected order across all ' + g.length + ' stances.' : 'Medians are not yet in monotonic order.'),
        noLedger: 'The verdict ledger could not be loaded; the scorecard and dependent counts are paused.',
        loadFailed: 'Research data could not be loaded. Please try again later.',
        hitLine: (g) => g.filter((x) => x.hits + x.misses > 0).map((x) => stanceLabel(x.stance, 'en') + ' ' + x.hits + '/' + (x.hits + x.misses) + ' right').join(' · '),
        misses: 'Biggest misses',
        legendHit: 'Filled = direction right', legendMiss: 'Hollow outline = direction wrong', legendNeutral: 'Translucent = neutral, not scored', legendSize: 'Small = low conviction',
        calTitle: 'Direction hit rate',
        calSample: (hits, count) => hits + ' correct out of ' + count + ' scored calls',
        calOpen: 'Open', calClosed: 'Closed',
        calMethod: 'Uses each report’s assigned benchmark. Excludes neutral calls and migration intervals.',
        calMedian: 'Book median relative to SMH',
        calNote: 'Dashed lines mark sample expansion',
        watchTitle: 'What deserves attention now',
        watchBreached: 'Breached monitors', watchChange: 'Recent stance changes', watchEarnings: 'Upcoming earnings',
        pending: 'Pending reassessment (inferred)',
        unlinkedBreaches: (n) => n === 1 ? '1 other breach without a linked stance trigger' : n + ' other breaches without linked stance triggers',
        adjudicated: (n) => n + (n === 1 ? ' other breach already reassessed' : ' other breaches already reassessed'),
        noneBreached: 'No reports awaiting reassessment.', noneChange: 'No stance changes in the last 45 days.', noneEarnings: (d) => 'No known earnings dates in the next ' + d + ' days.',
        earningsStatus: { estimated: 'Estimated date', 'issuer-confirmed': 'Company-confirmed', stale: 'Date needs updating' },
        earningsSession: { 'after-close': 'After market close', 'before-open': 'Before market open' },
        inDays: (n) => n === 0 ? 'today' : 'in ' + n + 'd',
        mapTitle: 'Book stance map', mapSub: 'One tile per company. Chain rows show performance against each company’s benchmark. The off-chain row shows price changes since each anchor. Open a tile for the verdict card.',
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
    const plot = document.getElementById('homeScorecard');
    if (plot) {
        plot.dataset.compact = String(plot.clientWidth < 520);
        plot.innerHTML = stripPlotSvg(groups, {
            lang: l,
            compact: plot.dataset.compact === 'true',
            reportIds: true,
            href: (e) => reportHref(e.reportId, l),
            label: (e) => tickerOf(e.reportId),
            highlight: misses.map((m) => m.reportId)
        }) +
        '<div class="hs-legend"><span><i class="lg lg-hit"></i>' + esc(T.legendHit) + '</span><span><i class="lg lg-miss"></i>' + esc(T.legendMiss) + '</span><span><i class="lg lg-neutral"></i>' + esc(T.legendNeutral) + '</span><span><i class="lg lg-small"></i>' + esc(T.legendSize) + '</span></div>' +
        '<div class="hs-facts"><span class="hs-hitline">' + esc(T.hitLine(groups)) + '</span>' +
        (misses.length ? '<span class="hs-misses">' + esc(T.misses) + '：' + misses.map((m) => {
            const r = model.reportById.get(m.reportId);
            return '<a href="' + esc(reportHref(m.reportId, l)) + '">' + esc(tickerOf(m.reportId)) + ' <span class="rv-muted">' + esc(stanceLabel(r?.stance || m.stance, l, true)) + '</span> ' + signedPct(m.relativePct) + '</a>';
        }).join(' · ') + '</span>' : '') + '</div>';
    }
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
        yFormat: (v) => signedPct(v, 0), ariaLabel: T.calMedian, breaks: expand.map((h) => ymdMs(h.date))
    });
    return '<div class="hc-history"><h3>' + esc(T.calMedian) + '</h3><strong>' + signedPct(hist.at(-1).medianRelativePct) + '</strong>' + chart +
        (expand.length ? '<p class="hc-note">' + esc(T.calNote) + '<br>' + expand.map((h) => esc(h.date) + ' (' + h.from + ' → ' + h.to + ')').join(' · ') + '</p>' : '') + '</div>';
}

function breachItems(all, l) {
    const T = TXT[l];
    const tracking = window.ResearchTracking;
    const breached = all.filter((item) => item.kind === 'breached');
    // Ask the ledger rule about each reading so a decision for one monitor cannot
    // mask another pending monitor on the same report. Group them for display below.
    const candidates = breached.filter((breach) => !breach.adjudicated && breach.sides.length);
    const key = (reportId, itemId) => JSON.stringify([reportId, itemId]);
    const watchRows = tracking?.buildTriggerWatchRows(candidates.map((breach) => ({
        ...breach.report, monitoring: [breach.item]
    })), undefined, model.data.triggerDuties) || [];
    const rowsByReading = new Map(watchRows.map((row) => [key(row.reportId, row.items[0].id), row]));
    const pending = [];
    const unlinked = [];
    const resolved = [];
    for (const breach of breached) {
        const row = rowsByReading.get(key(breach.report.id, breach.item.id));
        const label = tracking?.triggerDutyLabel(row?.duty, l);
        if (breach.adjudicated || row?.duty?.status === 'owner_maintained') {
            resolved.push({ ...breach, label });
        } else if (row) {
            pending.push({ ...breach, label: label || T.pending });
        } else if (!breach.sides.length) {
            unlinked.push(breach);
        }
    }
    return { pending, unlinked, resolved };
}

function renderWatch(l, all, { pending, unlinked, resolved }, now) {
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
    const changes = all.filter((i) => i.kind === 'stance-change').map((i) =>
        '<li><div class="hw-line">' + tickerLink(i.report) +
        stanceChipHtml(i.change.from.stance, null, l, { short: true }) + '<span class="hw-arrow">→</span>' + stanceChipHtml(i.change.to.stance, i.change.to.conviction, l, { short: true }) + '</div>' +
        '<span class="hw-date">' + esc(i.change.to.date) + '</span></li>');
    const earnings = all.filter((i) => i.kind === 'earnings').map((i) => {
        const { expectedDate, session, status } = i.earnings;
        const n = daysBetween(now, ymdMs(expectedDate));
        const date = [expectedDate, T.earningsSession[session], T.earningsStatus[status]].filter(Boolean).join(' · ');
        return '<li><div class="hw-line">' + head(i.report) + '<span class="hw-when">' + esc(T.inDays(n)) + '</span></div>' +
            '<span class="hw-date">' + esc(date) + '</span></li>';
    });
    root.innerHTML = '<div class="home-section-head"><h2>' + esc(T.watchTitle) + '</h2></div><div class="hw-grid">' +
        col(T.watchBreached, 'hw-breached', breachRows(pending), T.noneBreached, unlinkedNote + resolvedDetails) +
        col(T.watchChange, 'hw-change', changes, T.noneChange) +
        col(T.watchEarnings, 'hw-earnings', earnings, T.noneEarnings(EARNINGS_DAYS)) + '</div>';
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
        const valueText = signedPct(value, r.chainLayer ? 0 : 1);
        const tileLabel = [T.tileAria(companyName(r, l), stanceLabel(r.stance, l), signedPct(value), Boolean(r.chainLayer)),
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
    const root = document.getElementById('homeLinks');
    if (!root) return;
    const L = TXT[l].links;
    root.innerHTML = [
        ['/invest/research/verdict-ledger.html', L.ledger], ['/invest/research/monitoring-dashboard.html', L.monitor],
        ['/invest/research/coverage-map.html', L.map], ['/invest/research/reviews/', L.reviews]
    ].map(([href, label]) => '<a class="hero-link" href="' + esc(withLang(href, l)) + '">' + esc(label) + ' <span class="hero-link-arrow" aria-hidden="true">→</span></a>').join('') +
        '<a class="hero-link" href="/invest/research/feed.xml">' + esc(L.rss) + ' <span class="hero-link-arrow" aria-hidden="true">→</span></a>';
}

function renderAll() {
    if (!model) return;
    const l = lang();
    renderLinks(l);
    renderStatus(l);
    renderHero(l);
    renderCalibration(l);
    const now = todayMs();
    const queue = watchQueue(model, { limit: Infinity, earningsDays: EARNINGS_DAYS, now });
    const breaches = breachItems(queue, l);
    const reportIdSet = (items) => new Set(items.map(({ report }) => report.id));
    renderWatch(l, queue, breaches, now);
    renderMap(l, reportIdSet(breaches.pending), reportIdSet(breaches.unlinked));
}

async function init() {
    const data = await loadResearchData(['reports', 'verdicts', 'prices', 'calibration', 'earnings', 'coverage', 'triggerDuties']);
    if (!Array.isArray(data.reports)) {
        const plot = document.getElementById('homeScorecard');
        const renderError = () => {
            if (plot) plot.textContent = TXT[lang()].loadFailed;
        };
        renderError();
        new MutationObserver(renderError).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
        return;
    }
    model = buildModel(data);
    renderAll();
    new MutationObserver(renderAll).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
    const plot = document.getElementById('homeScorecard');
    if (plot) {
        new ResizeObserver(() => {
            if (plot.dataset.compact !== undefined && plot.dataset.compact !== String(plot.clientWidth < 520)) renderHero(lang());
        }).observe(plot);
    }
    document.addEventListener('click', (event) => {
        const link = event.target.closest('.hm-tile[data-report-id], .home-scorecard .rv-strip a[data-report-id]');
        if (!link || event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
        if (openDrawer(link.dataset.reportId, lang())) event.preventDefault();
    });
    const dialog = document.getElementById('verdictDrawer');
    dialog?.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });
}

init();
