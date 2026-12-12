// Shared research visualisation layer (research-hub v8).
// Zero-dependency ES module: data loading, derived model and inline-SVG builders
// shared by the index, verdict ledger, monitoring dashboard and report viewer.

const DATA_ROOT = '/invest/research/data/';
const SOURCES = {
    reports: 'reports.json',
    verdicts: 'verdicts.json',
    prices: 'prices.json',
    calibration: 'calibration-history.json',
    earnings: 'earnings-calendar.json',
    signals: 'signals.json',
    coverage: 'coverage-map.json',
    updates: 'daily-updates.json',
    benchmarks: 'benchmarks.json',
    triggerDuties: 'trigger-duties.json'
};

export const STANCE_ORDER = ['bullish', 'constructive', 'neutral-watch', 'cautious', 'high-risk-watch', 'bearish-avoid'];
const POSITIVE = new Set(['bullish', 'constructive']);
const NEGATIVE = new Set(['cautious', 'high-risk-watch', 'bearish-avoid']);

export const STANCE_TONE = {
    bullish: 'pos', constructive: 'pos', 'neutral-watch': 'neutral',
    cautious: 'caution', 'high-risk-watch': 'neg', 'bearish-avoid': 'neg'
};

const TEXT = {
    zh: {
        stance: { bullish: '看多', constructive: '偏多', 'neutral-watch': '中性观察', cautious: '谨慎', 'high-risk-watch': '高风险观察', 'bearish-avoid': '回避' },
        stanceShort: { bullish: '看多', constructive: '偏多', 'neutral-watch': '中性', cautious: '谨慎', 'high-risk-watch': '高风险', 'bearish-avoid': '回避' },
        conviction: { high: '高确信', medium: '中确信', low: '低确信' },
        reading: { within: '未越界', unclear: '待核实', breached: '越界', none: '未评级' },
        relAxis: '较指定基准的收益率差，单位为百分点',
        median: '中位',
        hit: '方向判对', miss: '方向判错', neutralPt: '中性（不计对错）',
        since: '自', days: '天',
        anchor: '锚点', last: '最新', vsBench: '相对', bench: '基准',
        upgrade: '上调条件', downgrade: '下调条件',
        coverageExit: '何时停止独立追踪',
        history: '立场历史', rationale: '判断理由', more: '展开全文',
        monitoring: '监控项', nextEarnings: '下次财报', earningsLabel: '财报',
        noVerdict: '链上报告，尚未进入台账打分', offChainNoScore: '链外报告，按设计不参与台账打分', ledgerDown: '台账暂不可用', carried: '沿用报价',
        linkedReadings: '关联监控读数',
        stanceTurns: '立场拐点', latestReading: '最新实测值', collapseReading: '收起实测值',
        readingAbove: '见上方', allTriggerReadings: '展开全部',
        calMedian: '全书中位相对', calBeat: '非中性判断跑赢占比', calScored: '已打分样本'
    },
    en: {
        stance: { bullish: 'Bullish', constructive: 'Constructive', 'neutral-watch': 'Neutral', cautious: 'Cautious', 'high-risk-watch': 'High-risk watch', 'bearish-avoid': 'Avoid' },
        stanceShort: { bullish: 'Bullish', constructive: 'Constr.', 'neutral-watch': 'Neutral', cautious: 'Cautious', 'high-risk-watch': 'High-risk', 'bearish-avoid': 'Avoid' },
        conviction: { high: 'High conviction', medium: 'Medium conviction', low: 'Low conviction' },
        reading: { within: 'Within', unclear: 'Unclear', breached: 'Breached', none: 'Unrated' },
        relAxis: 'Return versus assigned benchmark in percentage points',
        median: 'median',
        hit: 'Direction right', miss: 'Direction wrong', neutralPt: 'Neutral (not scored for direction)',
        since: 'since', days: 'd',
        anchor: 'Anchor', last: 'Last', vsBench: 'vs', bench: 'Benchmark',
        upgrade: 'Upgrade if', downgrade: 'Downgrade if',
        coverageExit: 'When to end standalone coverage',
        history: 'Stance history', rationale: 'Rationale', more: 'Read full rationale',
        monitoring: 'Monitoring', nextEarnings: 'Next earnings', earningsLabel: 'Earnings',
        noVerdict: 'Chain report not yet scored in the ledger', offChainNoScore: 'Off-chain report; not scored by design', ledgerDown: 'Ledger unavailable', carried: 'carried-forward quote',
        linkedReadings: 'Linked readings',
        stanceTurns: 'Stance turning points', latestReading: 'Latest reading', collapseReading: 'Collapse reading',
        readingAbove: 'See above', allTriggerReadings: 'Show all',
        calMedian: 'Book median relative', calBeat: 'Non-neutral calls beating benchmark', calScored: 'Scored sample'
    }
};

export function vt(lang, key) {
    const table = TEXT[lang] || TEXT.en;
    return table[key];
}

export function stanceLabel(stance, lang, short = false) {
    const table = vt(lang, short ? 'stanceShort' : 'stance') || {};
    return table[stance] || TEXT.en.stance[stance] || stance || '—';
}

export function convictionLabel(conviction, lang) {
    return (vt(lang, 'conviction') || {})[conviction] || conviction || '';
}

export function esc(value) {
    return String(value ?? '')
        .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

export function loc(value, lang) {
    if (value == null) return '';
    if (typeof value === 'string') return value;
    return (lang === 'en' ? value.en : value.zh) || value.en || value.zh || '';
}

export function signedPct(value, digits = 1) {
    if (typeof value !== 'number' || !Number.isFinite(value)) return '—';
    const f = 10 ** digits;
    const mag = Math.round(Math.abs(value) * f + 1e-9) / f;
    if (mag === 0) return (0).toFixed(digits) + '%';
    return (value > 0 ? '+' : '−') + mag.toFixed(digits) + '%';
}

// relativePct is the arithmetic difference between two percentage returns.
export function signedPoints(value, lang = 'en', digits = 1) {
    return signedPct(value, digits).replace('%', lang === 'zh' ? ' 个百分点' : ' pp');
}

export function ymdMs(value) {
    const m = String(value || '').match(/^(\d{4})-(\d{2})(?:-(\d{2}))?/);
    if (!m) return NaN;
    return Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3] || 1));
}

// Match the publication day (UTC+8) even when the reader is in a different timezone.
export function todayMs(at = new Date()) {
    const now = new Date(at.getTime() + 8 * 3600000);
    return Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
}

export function daysBetween(a, b) {
    return Math.round((b - a) / 86400000);
}

export function median(values) {
    const list = values.filter((v) => typeof v === 'number' && Number.isFinite(v)).sort((a, b) => a - b);
    if (!list.length) return null;
    const mid = Math.floor(list.length / 2);
    return list.length % 2 ? list[mid] : (list[mid - 1] + list[mid]) / 2;
}

export function shortTicker(ticker) {
    const raw = String(ticker || '');
    const first = raw.split('/')[0].trim();
    return (first.includes(':') ? first.split(':').slice(1).join(':') : first).trim() || raw;
}

// ---------------------------------------------------------------- loading

export async function loadResearchData(keys = Object.keys(SOURCES).filter((key) => key !== 'triggerDuties'), { optionalKeys = ['triggerDuties'] } = {}) {
    const out = {};
    await Promise.all(keys.map(async (key) => {
        try {
            if (globalThis.ResearchData) {
                out[key] = await globalThis.ResearchData.get(SOURCES[key].replace(/\.json$/, ''));
                return;
            }
            const response = await fetch(DATA_ROOT + SOURCES[key], { cache: 'no-store' });
            if (response.status === 404 && optionalKeys.includes(key)) {
                out[key] = null;
                return;
            }
            if (!response.ok) throw new Error('HTTP ' + response.status);
            out[key] = await response.json();
        } catch (error) {
            if (error.status === 404 && optionalKeys.includes(key)) {
                out[key] = null;
                return;
            }
            console.warn('research-viz: failed to load ' + key, error);
            out[key] = null;
        }
    }));
    return out;
}

export function buildModel(data) {
    const reports = Array.isArray(data.reports) ? data.reports : [];
    const current = reports.filter((r) => r && r.isCurrent !== false);
    const reportById = new Map(reports.map((r) => [r.id, r]));
    const verdictEntries = Array.isArray(data.verdicts?.entries) ? data.verdicts.entries : [];
    const verdictById = new Map(verdictEntries.map((e) => [e.reportId, e]));
    const priceEntries = Array.isArray(data.prices?.entries) ? data.prices.entries : [];
    const priceById = new Map(priceEntries.map((e) => [e.reportId, e]));
    const earningsById = new Map((Array.isArray(data.earnings?.entries) ? data.earnings.entries : []).map((e) => [e.reportId, e]));
    return {
        data, reports, current, reportById, verdictEntries, verdictById, priceById, earningsById,
        closed: Array.isArray(data.verdicts?.closed) ? data.verdicts.closed : [],
        calibration: Array.isArray(data.calibration) ? data.calibration : [],
        signals: Array.isArray(data.signals) ? data.signals : [],
        layers: Array.isArray(data.coverage?.layers) ? data.coverage.layers : [],
        planned: Array.isArray(data.coverage?.planned) ? data.coverage.planned : [],
        dataAsOf: data.verdicts?.dataAsOf || null,
        verdictsAvailable: Array.isArray(data.verdicts?.entries)
    };
}

// ---------------------------------------------------------------- derived

export function anchorReturn(report, model) {
    const price = model.priceById.get(report.id);
    const anchor = report.stanceHistory?.at(-1)?.price ?? price?.basePrice;
    return anchor && price?.lastClose ? (price.lastClose / anchor - 1) * 100 : price?.changePct;
}

export function directionOutcome(stance, rel) {
    if (typeof rel !== 'number' || !Number.isFinite(rel)) return 'na';
    if (POSITIVE.has(stance)) return rel > 0 ? 'hit' : 'miss';
    if (NEGATIVE.has(stance)) return rel < 0 ? 'hit' : 'miss';
    return 'neutral';
}

export function stanceGroups(entries, stanceKey = 'stance') {
    const groups = new Map();
    for (const entry of entries) {
        const stance = entry[stanceKey];
        if (typeof entry.relativePct !== 'number') continue;
        if (!groups.has(stance)) groups.set(stance, []);
        groups.get(stance).push(entry);
    }
    return STANCE_ORDER.filter((s) => groups.has(s)).map((stance) => {
        const list = groups.get(stance);
        const outcomes = list.map((e) => directionOutcome(stance, e.relativePct));
        return {
            stance,
            entries: list,
            n: list.length,
            median: median(list.map((e) => e.relativePct)),
            hits: outcomes.filter((o) => o === 'hit').length,
            misses: outcomes.filter((o) => o === 'miss').length
        };
    });
}

export function isMonotonic(groups) {
    const meds = groups.map((g) => g.median).filter((m) => m != null);
    if (meds.length < 2) return false;
    return meds.every((m, i) => i === 0 || m <= meds[i - 1]);
}

export function biggestMisses(entries, limit = 3, stanceKey = 'stance') {
    return entries
        .filter((e) => directionOutcome(e[stanceKey], e.relativePct) === 'miss')
        .sort((a, b) => Math.abs(b.relativePct) - Math.abs(a.relativePct))
        .slice(0, limit);
}

export function freshness(model, now = todayMs()) {
    const asOf = ymdMs(model.dataAsOf);
    const stanced = model.current.filter((r) => r.stance);
    // The ledger only scores chain reports (validate_verdicts.current_chain_ids);
    // off-chain reports are excluded by design, not missing.
    const offChain = stanced.filter((r) => !r.chainLayer);
    const unscored = stanced.filter((r) => r.chainLayer && !model.verdictById.has(r.id));
    let dated = 0; let overdue = 0; let unrated = 0; let breached = 0; let total = 0;
    for (const r of stanced) {
        for (const item of r.monitoring || []) {
            total += 1;
            if (!item.reading) unrated += 1;
            if (item.reading === 'breached') breached += 1;
            const dueEnd = dueMs(item.nextCheckDate);
            if (Number.isFinite(dueEnd)) {
                dated += 1;
                const readingDate = isoDayMs(item.readingAsOf);
                if (dueEnd < now && (!Number.isFinite(readingDate) || readingDate <= dueEnd)) overdue += 1;
            }
        }
    }
    return {
        dataAsOf: model.dataAsOf,
        ageDays: Number.isFinite(asOf) ? daysBetween(asOf, now) : null,
        scored: model.verdictEntries.length,
        stanced: stanced.length,
        unscored, offChain,
        monitoringTotal: total, dated, overdue, unrated, breached
    };
}

export function monitoringItemsFor(report) {
    return Array.isArray(report?.monitoring) ? report.monitoring : [];
}

export function lastStanceChange(report) {
    const hist = Array.isArray(report?.stanceHistory) ? report.stanceHistory : [];
    for (let i = hist.length - 1; i > 0; i -= 1) {
        // Match update_verdicts.is_migration: a legacy interval is not a call.
        if (Object.hasOwn(hist[i - 1], 'conviction') && hist[i].stance !== hist[i - 1].stance) return { from: hist[i - 1], to: hist[i] };
    }
    return null;
}

// monitoring id -> list of trigger sides that reference it (an item can back both).
export function triggerIds(report) {
    const ids = new Map();
    for (const side of ['upgrade', 'downgrade']) {
        for (const id of report?.stanceTriggers?.[side]?.monitoringIds || []) {
            if (!ids.has(id)) ids.set(id, []);
            if (!ids.get(id).includes(side)) ids.get(id).push(side);
        }
    }
    return ids;
}

function isoDayMs(value) {
    if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value) || value.startsWith('0000-')) return NaN;
    const ms = Date.parse(value);
    return Number.isFinite(ms) && new Date(ms).toISOString().slice(0, 10) === value ? ms : NaN;
}

// Month-precision dates ("2026-12") resolve to the last day of that month.
export function dueMs(value) {
    if (typeof value !== 'string' || value.length !== 7) return isoDayMs(value);
    const first = new Date(isoDayMs(value + '-01'));
    return first.setUTCMonth(first.getUTCMonth() + 1, 0);
}

export const RECENT_CHANGE_DAYS = 45;

export function isRecentChange(change, now = todayMs()) {
    if (!change) return false;
    const at = ymdMs(change.to.date);
    if (!Number.isFinite(at)) return false;
    const age = daysBetween(at, now);
    return age >= 0 && age <= RECENT_CHANGE_DAYS;
}

// Ordered "what deserves attention" queue across the book.
export function watchQueue(model, { now = todayMs(), limit = 8, earningsDays = 21 } = {}) {
    const items = [];
    for (const report of model.current) {
        if (!report.stance) continue;
        const triggers = triggerIds(report);
        const hist = report.stanceHistory || [];
        const lastStanceDate = hist.length ? ymdMs(hist[hist.length - 1].date) : NaN;
        for (const item of monitoringItemsFor(report)) {
            if (item.reading !== 'breached') continue;
            const readAt = ymdMs(item.readingAsOf);
            // Same boundary as tracking-rules.js: only a stance dated strictly after
            // the grade counts as re-adjudicated.
            const adjudicated = Number.isFinite(lastStanceDate) && Number.isFinite(readAt) && lastStanceDate > readAt;
            items.push({
                kind: 'breached', report, item, sides: triggers.get(item.id) || [], adjudicated,
                date: item.readingAsOf, rank: (adjudicated ? 2 : 0) + (triggers.has(item.id) ? 0 : 1)
            });
        }
        const change = lastStanceChange(report);
        if (isRecentChange(change, now)) {
            items.push({ kind: 'stance-change', report, change, date: change.to.date, rank: 3 });
        }
        const earnings = model.earningsById.get(report.id);
        const when = ymdMs(earnings?.expectedDate);
        const dayPrecision = earnings && earnings.precision !== 'month' && /^\d{4}-\d{2}-\d{2}$/.test(String(earnings.expectedDate || ''));
        if (dayPrecision && earnings.status !== 'stale' && Number.isFinite(when) && when >= now && daysBetween(now, when) <= earningsDays) {
            items.push({ kind: 'earnings', report, earnings, date: earnings.expectedDate, rank: 4 + daysBetween(now, when) / 100 });
        }
    }
    items.sort((a, b) => a.rank - b.rank || String(b.date || '').localeCompare(String(a.date || '')));
    return items.slice(0, limit);
}

// ---------------------------------------------------------------- SVG builders

function scale(d0, d1, r0, r1) {
    const k = (r1 - r0) / ((d1 - d0) || 1);
    return (v) => r0 + (v - d0) * k;
}

function niceDomain(values, pad = 5, step = 10) {
    const lo = Math.min(0, ...values);
    const hi = Math.max(0, ...values);
    return [Math.floor((lo - pad) / step) * step, Math.ceil((hi + pad) / step) * step];
}

function swarm(points, radius) {
    // Greedy 1-D beeswarm: alternate above/below the lane centre.
    const placed = [];
    const sorted = [...points].sort((a, b) => a.x - b.x);
    for (const p of sorted) {
        let offset = 0;
        for (let k = 0; k < 40; k += 1) {
            const candidate = k === 0 ? 0 : (k % 2 ? 1 : -1) * Math.ceil(k / 2) * radius * 1.9;
            const clash = placed.some((q) => Math.abs(q.x - p.x) < radius * 2 && Math.abs(q.dy - candidate) < radius * 1.9);
            if (!clash) { offset = candidate; break; }
        }
        placed.push({ ...p, dy: offset });
    }
    return placed;
}

/**
 * Stance strip plot. Pass compact: true to place labels and medians above each lane.
 * Pass reportIds: true when the host uses the links to open a report dialog.
 */
export function stripPlotSvg(groups, { lang = 'zh', href = () => null, label = (e) => e.reportId, stanceKey = 'stance', highlight = [], detail = null, compact = false, reportIds = false } = {}) {
    if (!groups.length) return '';
    const all = groups.flatMap((g) => g.entries.map((e) => e.relativePct));
    const [d0, d1] = niceDomain(all);
    const labels = groups.map((g) => stanceLabel(g.stance, lang));
    const labelWidth = (text) => [...text].reduce((width, char) => width + (/[^\x00-\xff]/u.test(char) ? 15 : 9), 0);
    const W = compact ? 330 : 760;
    const left = compact ? 17 : 22 + Math.max(...labels.map(labelWidth));
    const right = compact ? 17 : 102;
    const top = 10;
    const x = scale(d0, d1, left, W - right);
    const highlightSet = new Set(Array.isArray(highlight) ? highlight : []);
    const isHighlighted = typeof highlight === 'function' ? highlight : (e) => highlightSet.has(e) || highlightSet.has(e.reportId);
    const lanes = groups.map((g) => {
        const points = swarm(g.entries.map((e) => ({ e, x: x(e.relativePct) })), compact ? 3.7 : 5.2);
        const spread = Math.max(0, ...points.map((p) => Math.abs(p.dy)));
        const plotH = Math.max(compact ? 43 : 58, spread * 2 + 32);
        return { points, plotH };
    });
    const headingH = compact ? 23 : 0;
    const gap = 6;
    const H = top + lanes.reduce((sum, lane) => sum + lane.plotH + headingH + gap, 0) + 21;
    const parts = ['<svg class="rv-strip' + (compact ? ' rv-strip-compact' : '') + '" viewBox="0 0 ' + W + ' ' + H + '" role="' + (reportIds ? 'group' : 'img') + '" aria-label="' + esc(vt(lang, 'relAxis')) + '">'];
    const tickStep = compact && d1 - d0 > 80 ? Math.ceil((d1 - d0) / 80) * 10 : 10;
    for (let v = d0; v <= d1; v += 10) {
        if (v % tickStep !== 0) continue;
        parts.push('<line class="rv-grid' + (v === 0 ? ' rv-zero' : '') + '" x1="' + x(v) + '" x2="' + x(v) + '" y1="' + (top + headingH - 2) + '" y2="' + (H - 22) + '"/>');
        parts.push('<text class="rv-tick" x="' + x(v) + '" y="' + (H - 8) + '" text-anchor="middle">' + (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v) + '</text>');
    }
    let rowTop = top;
    groups.forEach((g, i) => {
        const { points, plotH } = lanes[i];
        const plotTop = rowTop + headingH;
        const cy = plotTop + plotH / 2;
        const tone = STANCE_TONE[g.stance] || 'neutral';
        parts.push('<g class="rv-lane rv-tone-' + tone + '">');
        parts.push('<rect class="rv-lane-bg" x="' + left + '" y="' + plotTop + '" width="' + (W - left - right) + '" height="' + plotH + '" rx="6"/>');
        if (compact) {
            parts.push('<text class="rv-lane-label" x="' + left + '" y="' + (rowTop + 15) + '">' + esc(labels[i]) + '<tspan class="rv-lane-n" dx="8">n=' + g.n + '</tspan></text>');
        } else {
            parts.push('<text class="rv-lane-label" x="' + (left - 12) + '" y="' + (cy - 2) + '" text-anchor="end">' + esc(labels[i]) + '</text>');
            parts.push('<text class="rv-lane-n" x="' + (left - 12) + '" y="' + (cy + 13) + '" text-anchor="end">n=' + g.n + '</text>');
        }
        if (g.median != null) {
            const mx = x(g.median);
            parts.push('<line class="rv-median" x1="' + mx + '" x2="' + mx + '" y1="' + (plotTop + 4) + '" y2="' + (plotTop + plotH - 4) + '"/>');
            const median = signedPoints(g.median);
            parts.push(compact
                ? '<text class="rv-median-value" x="' + (W - right) + '" y="' + (rowTop + 15) + '" text-anchor="end"><tspan class="rv-lane-n">' + esc(vt(lang, 'median')) + ' </tspan>' + median + '</text>'
                : '<text class="rv-median-value" x="' + (W - right + 10) + '" y="' + (cy + 6) + '">' + median + '</text>');
        }
        for (const p of points) {
            const outcome = directionOutcome(g.stance, p.e.relativePct);
            const low = p.e.conviction === 'low';
            const r = compact ? (low ? 2.7 : 3.5) : (low ? 3.8 : 5);
            const link = href(p.e);
            const title = label(p.e) + ' · ' + signedPoints(p.e.relativePct, lang) + ' ' + vt(lang, 'vsBench') + ' ' + (p.e.benchmarkSymbol || '') +
                ' · ' + (outcome === 'hit' ? vt(lang, 'hit') : outcome === 'miss' ? vt(lang, 'miss') : vt(lang, 'neutralPt')) +
                (detail ? ' · ' + detail(p.e) : '');
            const reportAttr = reportIds && p.e.reportId ? ' data-report-id="' + esc(p.e.reportId) + '"' : '';
            const dot = '<circle class="rv-dot rv-' + outcome + '" cx="' + p.x.toFixed(1) + '" cy="' + (cy + p.dy).toFixed(1) + '" r="' + r + '"' + reportAttr + '><title>' + esc(title) + '</title></circle>';
            parts.push(link ? '<a href="' + esc(link) + '" aria-label="' + esc(title) + '"' +
                (reportAttr ? reportAttr + ' aria-haspopup="dialog"' : '') + '>' + dot + '</a>' : dot);
            if (isHighlighted(p.e)) {
                parts.push('<text class="rv-callout" x="' + p.x.toFixed(1) + '" y="' + (cy + p.dy - 9).toFixed(1) + '" text-anchor="middle">' + esc(label(p.e)) + '</text>');
            }
        }
        parts.push('</g>');
        rowTop += plotH + headingH + gap;
    });
    parts.push('</svg>');
    return parts.join('');
}

/** Small multi-line chart. series: [{ key, values:[{t,v}], className, label }] */
export function lineChartSvg(series, { height = 120, width = 360, yFormat = (v) => v, refLine = null, yDomain = null, ariaLabel = '', yTicks = null, breaks = [] } = {}) {
    const pts = series.flatMap((s) => s.values).filter((p) => Number.isFinite(p.t) && Number.isFinite(p.v));
    if (!pts.length) return '';
    const t0 = Math.min(...pts.map((p) => p.t)); const t1 = Math.max(...pts.map((p) => p.t));
    let [v0, v1] = yDomain || [Math.min(...pts.map((p) => p.v)), Math.max(...pts.map((p) => p.v))];
    if (refLine != null) { v0 = Math.min(v0, refLine); v1 = Math.max(v1, refLine); }
    const padV = (v1 - v0) * 0.12 || 1; v0 -= padV; v1 += padV;
    const L = 40; const R = 8; const T = 8; const B = 20;
    const x = scale(t0, t1, L, width - R); const y = scale(v0, v1, height - B, T);
    const out = ['<svg class="rv-line" viewBox="0 0 ' + width + ' ' + height + '" role="img" aria-label="' + esc(ariaLabel) + '">'];
    for (const v of yTicks || [v0 + padV, (v0 + v1) / 2, v1 - padV]) {
        out.push('<line class="rv-grid" x1="' + L + '" x2="' + (width - R) + '" y1="' + y(v) + '" y2="' + y(v) + '"/>');
        out.push('<text class="rv-tick" x="' + (L - 6) + '" y="' + (y(v) + 3) + '" text-anchor="end">' + esc(yFormat(v)) + '</text>');
    }
    if (refLine != null) out.push('<line class="rv-zero" x1="' + L + '" x2="' + (width - R) + '" y1="' + y(refLine) + '" y2="' + y(refLine) + '"/>');
    const breakTimes = new Set(breaks.filter((t) => t > t0 && t <= t1));
    for (const t of breakTimes) {
        out.push('<line class="rv-sample-break" x1="' + x(t) + '" x2="' + x(t) + '" y1="' + T + '" y2="' + (height - B) + '"/>');
    }
    const fmtDate = (t) => new Date(t).toISOString().slice(5, 10);
    out.push('<text class="rv-tick" x="' + L + '" y="' + (height - 5) + '">' + fmtDate(t0) + '</text>');
    out.push('<text class="rv-tick" x="' + (width - R) + '" y="' + (height - 5) + '" text-anchor="end">' + fmtDate(t1) + '</text>');
    for (const s of series) {
        const vals = s.values.filter((p) => Number.isFinite(p.v)).sort((a, b) => a.t - b.t);
        if (!vals.length) continue;
        const d = vals.map((p, i) => (i && !breakTimes.has(p.t) ? 'L' : 'M') + x(p.t).toFixed(1) + ' ' + y(p.v).toFixed(1)).join(' ');
        out.push('<path class="rv-series ' + (s.className || '') + '" d="' + d + '"/>');
        const lastPt = vals[vals.length - 1];
        out.push('<circle class="rv-series-end ' + (s.className || '') + '" cx="' + x(lastPt.t) + '" cy="' + y(lastPt.v) + '" r="3"><title>' + esc((s.label || '') + ' ' + yFormat(lastPt.v)) + '</title></circle>');
    }
    out.push('</svg>');
    return out.join('');
}

/** Stance history step chart for one report. history: [{date, stance, price}] */
export function stanceStepSvg(history, { lang = 'zh', lastDate = null, lastClose = null, width = 520, height = 92 } = {}) {
    const hist = (history || []).filter((h) => Number.isFinite(ymdMs(h.date)));
    if (!hist.length) return '';
    const points = hist.map((h) => ({ t: ymdMs(h.date), price: h.price, stance: h.stance }));
    const endT = Number.isFinite(ymdMs(lastDate)) ? Math.max(ymdMs(lastDate), points[points.length - 1].t) : points[points.length - 1].t + 86400000 * 7;
    const prices = points.map((p) => p.price).concat(typeof lastClose === 'number' ? [lastClose] : []).filter((v) => typeof v === 'number');
    const t0 = points[0].t; const span = Math.max(endT - t0, 86400000);
    const L = 8; const R = 64; const T = 16; const B = 22;
    const x = scale(t0, t0 + span, L, width - R);
    const p0 = prices.length ? Math.min(...prices) : 0; const p1 = prices.length ? Math.max(...prices) : 1;
    const pad = (p1 - p0) * 0.15 || p1 * 0.05 || 1;
    const y = scale(p0 - pad, p1 + pad, height - B, T);
    const summary = points.map((p) => new Date(p.t).toISOString().slice(0, 10) + ' ' + stanceLabel(p.stance, lang) + (typeof p.price === 'number' ? ' @ ' + p.price : '')).join('; ') +
        (typeof lastClose === 'number' ? '; ' + vt(lang, 'last') + ' ' + lastClose : '');
    const out = ['<svg class="rv-step" viewBox="0 0 ' + width + ' ' + height + '" role="img" aria-label="' + esc(vt(lang, 'history') + ': ' + summary) + '"><desc>' + esc(summary) + '</desc>'];
    points.forEach((p, i) => {
        const nextT = i + 1 < points.length ? points[i + 1].t : endT;
        const tone = STANCE_TONE[p.stance] || 'neutral';
        out.push('<rect class="rv-band rv-tone-' + tone + '" x="' + x(p.t) + '" y="' + (height - B + 4) + '" width="' + Math.max(2, x(nextT) - x(p.t) - 1) + '" height="6" rx="2"><title>' + esc(p.stance && stanceLabel(p.stance, lang)) + ' · ' + new Date(p.t).toISOString().slice(0, 10) + '</title></rect>');
    });
    const linePts = points.filter((p) => typeof p.price === 'number').map((p) => [x(p.t), y(p.price)]);
    if (typeof lastClose === 'number') linePts.push([x(endT), y(lastClose)]);
    if (linePts.length > 1) out.push('<path class="rv-price-path" d="' + linePts.map((pt, i) => (i ? 'L' : 'M') + pt[0].toFixed(1) + ' ' + pt[1].toFixed(1)).join(' ') + '"/>');
    points.forEach((p) => {
        if (typeof p.price !== 'number') return;
        const tone = STANCE_TONE[p.stance] || 'neutral';
        out.push('<circle class="rv-step-dot rv-tone-' + tone + '" cx="' + x(p.t) + '" cy="' + y(p.price) + '" r="4"><title>' + esc(new Date(p.t).toISOString().slice(0, 10) + ' · ' + stanceLabel(p.stance, lang) + ' · ' + p.price) + '</title></circle>');
    });
    if (typeof lastClose === 'number') {
        out.push('<circle class="rv-step-last" cx="' + x(endT) + '" cy="' + y(lastClose) + '" r="3.5"/>');
        out.push('<text class="rv-tick" x="' + (x(endT) + 8) + '" y="' + (y(lastClose) + 4) + '">' + esc(String(lastClose)) + '</text>');
    }
    out.push('<text class="rv-tick" x="' + L + '" y="' + (T - 4) + '">' + esc(new Date(t0).toISOString().slice(0, 10)) + '</text>');
    out.push('</svg>');
    return out.join('');
}

/** Inline relative-performance bar for tables (HTML, not SVG). */
export function relBarHtml(value, { domain = 50, lang = 'en' } = {}) {
    if (typeof value !== 'number' || !Number.isFinite(value)) return '<span class="rv-relbar rv-relbar-empty">—</span>';
    const pct = Math.min(Math.abs(value), domain) / domain * 50;
    const side = value >= 0 ? 'pos' : 'neg';
    return '<span class="rv-relbar" title="' + esc(signedPoints(value, lang)) + '"><span class="rv-relbar-track"><span class="rv-relbar-fill rv-relbar-' + side + '" style="width:' + pct.toFixed(1) + '%"></span></span><span class="rv-relbar-value">' + signedPoints(value, lang) + '</span></span>';
}

export function stanceChipHtml(stance, conviction, lang, { short = false } = {}) {
    if (!stance) return '';
    const tone = STANCE_TONE[stance] || 'neutral';
    const conv = conviction ? '<span class="rv-chip-conv">' + esc(convictionLabel(conviction, lang)) + '</span>' : '';
    return '<span class="rv-stance-chip rv-tone-' + tone + (conviction === 'low' ? ' rv-conv-low' : '') + '"><span class="rv-chip-dot" aria-hidden="true"></span>' + esc(stanceLabel(stance, lang, short)) + conv + '</span>';
}

export function readingKey(item) {
    return item?.reading && ['within', 'unclear', 'breached'].includes(item.reading) ? item.reading : 'none';
}

export function readingPipsHtml(items, lang) {
    const order = { breached: 0, unclear: 1, within: 2, none: 3 };
    return '<span class="rv-pips">' + [...items].sort((a, b) => order[readingKey(a)] - order[readingKey(b)]).map((item) =>
        '<span class="rv-pip rv-pip-' + readingKey(item) + '" title="' + esc(loc(item.metric, lang) + ' · ' + vt(lang, 'reading')[readingKey(item)]) + '"></span>'
    ).join('') + '</span>';
}

// ---------------------------------------------------------------- verdict card

function earningsLabel(earnings, lang) {
    if (!earnings?.expectedDate) return '—';
    const zh = lang !== 'en';
    const due = dueMs(earnings.expectedDate);
    const monthOnly = earnings.precision === 'month' || /^\d{4}-\d{2}$/.test(String(earnings.expectedDate));
    if (Number.isFinite(due) && due < todayMs()) {
        const confirmedPast = earnings.status === 'issuer-confirmed' || earnings.sourceType === 'issuer-ir';
        return (confirmedPast ? (zh ? '上次 ' : 'last ') : (zh ? '原预计 ' : 'was expected ')) + (monthOnly ? (zh ? '约 ' : '~') : '') + esc(earnings.expectedDate) +
            ' <span class="rv-muted">(' + (zh ? '日历待更新' : 'calendar not rolled') + ')</span>';
    }
    const confirmed = earnings.status === 'issuer-confirmed';
    return (monthOnly ? (zh ? '约 ' : '~') : '') + esc(earnings.expectedDate) +
        (confirmed ? '' : ' <span class="rv-muted">(' + (zh ? '预计' : 'estimated') + ')</span>');
}

function firstSentence(text) {
    const s = String(text || '').trim();
    const m = s.match(/^(.{20,260}?[。.!?！？；;])(\s|$)/u);
    return m ? m[1] : s.slice(0, 220) + (s.length > 220 ? '…' : '');
}

function stanceTurnsHtml(history, lang) {
    const dated = history.filter((entry) => Number.isFinite(ymdMs(entry.date)));
    const turns = dated.filter((entry, index) => index === 0 || entry.stance !== dated[index - 1].stance);
    if (!turns.length) return '';
    const format = new Intl.NumberFormat(lang === 'zh' ? 'zh-CN' : 'en-US', { maximumFractionDigits: 4 });
    return '<ul class="rv-stance-turns" aria-label="' + esc(vt(lang, 'stanceTurns')) + '">' + turns.map((entry) =>
        '<li><time datetime="' + esc(entry.date) + '">' + esc(entry.date) + '</time> · ' +
        esc(stanceLabel(entry.stance, lang, true)) + ' · ' + (Number.isFinite(entry.price) ? format.format(entry.price) : '—') + '</li>'
    ).join('') + '</ul>';
}

function triggerItemHtml(item, lang, reading = '') {
    const key = readingKey(item);
    return '<li' + (reading ? ' class="rv-trigger-with-reading"' : '') + '><span class="rv-pip rv-pip-' + key +
        '" aria-hidden="true"></span><span class="rv-reading-tag rv-reading-' + key + '">' + esc(vt(lang, 'reading')[key]) +
        '</span> ' + esc(loc(item.metric, lang)) + (item.readingAsOf ? '<span class="rv-trigger-date">' + esc(item.readingAsOf) + '</span>' : '') + reading + '</li>';
}

function triggerColumnHtml(side, lang, condition, rows) {
    return '<div class="rv-trigger rv-trigger-' + side + '">' +
        '<div class="rv-trigger-head">' + (side === 'upgrade' ? '↑ ' : '↓ ') + esc(vt(lang, side)) + '</div>' + condition +
        (rows.length ? '<ul class="rv-trigger-items">' + rows.join('') + '</ul>' : '') + '</div>';
}

function enhancedTriggersHtml(report, linkedItems, lang) {
    const seen = new Set();
    function renderItem(item) {
        if (seen.has(item.id)) {
            return '<li class="rv-trigger-repeat" title="' + esc(loc(item.metric, lang)) + '">' + esc(vt(lang, 'readingAbove')) + '</li>';
        }
        seen.add(item.id);
        const latest = esc(loc(item.latest, lang));
        if (!latest) return triggerItemHtml(item, lang);
        const label = esc(vt(lang, 'latestReading'));
        return triggerItemHtml(item, lang, '<details class="rv-trigger-reading"><summary>' +
            '<span class="rv-trigger-reading-preview">' + label + ' · ' + latest + '</span>' +
            '<span class="rv-trigger-reading-collapse">' + esc(vt(lang, 'collapseReading')) + '</span></summary>' +
            '<p>' + latest + '</p></details>');
    }

    const columns = ['upgrade', 'downgrade'].map((side) => [side, linkedItems(side)]);
    const firstIds = new Set();
    const uniqueIndexes = columns.map(([, items]) => items.flatMap((item, index) => {
        if (firstIds.has(item.id)) return [];
        firstIds.add(item.id);
        return [index];
    }));
    const [upgrade, downgrade] = uniqueIndexes;
    const upgradeLimit = Math.min(upgrade.length, Math.max(2, 4 - downgrade.length));
    const visibleIndexes = [new Set(upgrade.slice(0, upgradeLimit)), new Set(downgrade.slice(0, 4 - upgradeLimit))];
    const compactList = columns[0][1].length + columns[1][1].length > 4;
    const visible = columns.map(([side, items], columnIndex) => {
        const trigger = report.stanceTriggers[side];
        if (!trigger) return '';
        const rows = items.filter((_, index) => !compactList || visibleIndexes[columnIndex].has(index)).map(renderItem);
        return triggerColumnHtml(side, lang, '<p class="rv-trigger-text">' + esc(loc(trigger, lang)) + '</p>', rows);
    }).join('');
    const remaining = compactList ? columns.map(([side, items], columnIndex) => {
        const rows = items.filter((_, index) => !visibleIndexes[columnIndex].has(index)).map(renderItem);
        return rows.length ? triggerColumnHtml(side, lang, '', rows) : '';
    }).join('') : '';
    return '<div class="rv-vc-triggers">' + visible + '</div>' + (remaining
        ? '<details class="rv-trigger-more"><summary>' + esc(vt(lang, 'allTriggerReadings')) + '</summary><div class="rv-vc-triggers">' + remaining + '</div></details>'
        : '');
}

export function verdictCardHtml(report, model, lang, { compact = false, reportHref = null, enhanced = false } = {}) {
    if (!report?.stance) return '';
    const T = (k) => vt(lang, k);
    const verdict = model.verdictById.get(report.id);
    const price = model.priceById.get(report.id);
    const history = report.stanceHistory || [];
    // Keep legacy anchors for price fallback but start the visual history at
    // the first formal call, just like the report's evolution path.
    const firstCall = history.findIndex(entry => Object.hasOwn(entry, 'conviction'));
    const hist = firstCall < 0 ? [] : history.slice(firstCall);
    const lastHist = history.at(-1);
    const stanceDate = verdict?.stanceDate || lastHist?.date || report.priceAsOf;
    const anchorPrice = verdict?.priceAtStance ?? lastHist?.price ?? price?.basePrice;
    const lastClose = verdict?.lastClose ?? price?.lastClose;
    const lastDate = verdict?.lastDate ?? price?.lastDate;
    const change = verdict
        ? verdict.changePct ?? (anchorPrice && lastClose ? (lastClose / anchorPrice - 1) * 100 : price?.changePct)
        : anchorReturn(report, model);
    const days = Number.isFinite(ymdMs(stanceDate)) && Number.isFinite(ymdMs(lastDate)) ? daysBetween(ymdMs(stanceDate), ymdMs(lastDate)) : null;
    const items = monitoringItemsFor(report);
    const itemById = new Map(items.map((i) => [i.id, i]));
    const earnings = model.earningsById.get(report.id);
    const outcome = verdict ? directionOutcome(report.stance, verdict.relativePct) : 'na';

    const linkedItems = (side) => (report.stanceTriggers?.[side]?.monitoringIds || []).map((id) => itemById.get(id)).filter(Boolean);
    const triggerCol = (side) => {
        const trigger = report.stanceTriggers?.[side];
        if (!trigger) return '';
        return triggerColumnHtml(side, lang, '<p class="rv-trigger-text">' + esc(loc(trigger, lang)) + '</p>',
            linkedItems(side).map((item) => triggerItemHtml(item, lang)));
    };

    const rationale = loc(report.stanceRationale, lang);
    const coverageExit = loc(report.coverageExit, lang);
    const earningsText = earningsLabel(earnings, lang);

    return '<section class="rv-verdict-card rv-tone-' + (STANCE_TONE[report.stance] || 'neutral') + (compact ? ' rv-compact' : '') + '" aria-label="' + esc(stanceLabel(report.stance, lang)) + '">' +
        '<header class="rv-vc-head">' +
            '<div class="rv-vc-stance">' + stanceChipHtml(report.stance, report.conviction, lang) +
            (stanceDate ? '<span class="rv-muted">' + esc(T('since')) + ' ' + esc(stanceDate) + (days != null ? ' · ' + days + ' ' + esc(T('days')) : '') + '</span>' : '') + '</div>' +
            (reportHref ? '<div class="rv-vc-links"><a class="rv-vc-link" href="' + esc(reportHref.split('#')[0]) + '#evolution">' +
                (lang === 'en' ? 'Follow the thesis' : '判断演变') + '</a><a class="rv-vc-link" href="' + esc(reportHref) + '">' +
                (lang === 'en' ? 'Open report →' : '阅读报告 →') + '</a></div>' : '') +
        '</header>' +
        '<div class="rv-vc-metrics">' +
            '<div class="rv-metric"><span class="rv-metric-label">' + esc(T('anchor')) + ' → ' + esc(T('last')) + '</span><span class="rv-metric-value">' + esc(anchorPrice ?? '—') + ' → ' + esc(lastClose ?? '—') + '</span>' +
                '<span class="rv-metric-sub">' + esc(lastDate || '') + (price?.status === 'carried-forward' ? ' · ' + esc(T('carried')) : '') + '</span></div>' +
            '<div class="rv-metric"><span class="rv-metric-label">' + (verdict ? (lang === 'en' ? 'Price change since stance' : '自立场日涨跌') : (lang === 'en' ? 'Price change since anchor' : '自锚点涨跌')) + '</span><span class="rv-metric-value rv-num">' + signedPct(change) + '</span></div>' +
            (verdict ? '<div class="rv-metric rv-metric-key rv-' + outcome + '"><span class="rv-metric-label">' + esc(T('vsBench')) + ' ' + esc(verdict.benchmarkSymbol || '') + ' (' + signedPct(verdict.benchmarkChangePct) + ')</span><span class="rv-metric-value rv-num">' + signedPoints(verdict.relativePct, lang) + '</span><span class="rv-metric-sub">' + esc(outcome === 'hit' ? T('hit') : outcome === 'miss' ? T('miss') : T('neutralPt')) + '</span></div>'
                : '<div class="rv-metric"><span class="rv-metric-label">' + esc(T('bench')) + '</span><span class="rv-metric-sub">' + esc(model.verdictsAvailable === false ? T('ledgerDown') : report.chainLayer ? T('noVerdict') : T('offChainNoScore')) + '</span></div>') +
            '<div class="rv-metric"><span class="rv-metric-label">' + esc(T('monitoring')) + ' · ' + items.length + '</span>' + readingPipsHtml(items, lang) +
                '<span class="rv-metric-sub">' + esc(T('earningsLabel')) + ' ' + earningsText + '</span></div>' +
        '</div>' +
        (hist.length ? '<div class="rv-vc-history"><div class="rv-vc-label">' + esc(T('history')) + '</div>' + stanceStepSvg(hist, { lang, lastDate, lastClose }) + (enhanced ? stanceTurnsHtml(hist, lang) : '') + '</div>' : '') +
        (compact ? '' : (rationale ? '<details class="rv-vc-rationale"><summary><span class="rv-vc-label">' + esc(T('rationale')) + '</span> ' + esc(firstSentence(rationale)) + '</summary><p>' + esc(rationale) + '</p></details>' : '')) +
        (report.stanceTriggers ? (enhanced ? enhancedTriggersHtml(report, linkedItems, lang)
            : '<div class="rv-vc-triggers">' + triggerCol('upgrade') + triggerCol('downgrade') + '</div>') : '') +
        (!compact && coverageExit ? '<details class="rv-vc-rationale rv-coverage-exit"><summary><span class="rv-vc-label">' +
            esc(T('coverageExit')) + '</span></summary><p>' + esc(coverageExit) + '</p></details>' : '') +
    '</section>';
}
