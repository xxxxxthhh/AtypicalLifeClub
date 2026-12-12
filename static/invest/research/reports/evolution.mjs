import { esc, loc, stanceLabel, stanceChipHtml, STANCE_TONE } from '../research-viz.mjs?v=20261213';

const COPY = {
    zh: {
        heading: '判断演变', initial: '初始判断', change: '改判', review: '维持立场',
        legacy: '旧口径记录', migration: '口径迁移', facts: '事实更新', stance: '改判说明',
        collected: '收录', evidence: '证据', latest: '最近收录', open: '查看证据记录',
        changes: n => '只看改判 · ' + n, all: n => '全部记录 · ' + n, close: '收起记录',
        note: '当时的记录', noNote: '本次立场记录没有附加说明。',
        what: '发生了什么', impact: '对判断的影响', next: '下一步看什么',
        order: '按立场记录日和更新收录日倒序排列。改判次数只统计立场变化，不含口径迁移。',
        unavailable: '研究更新暂时无法核验，仅展示立场记录。',
        missing: '未找到这份报告对应的更新，请在下方查看其他记录。',
        legacyNote: '原记录没有标注确信度，保留当时的立场供查阅。',
        migrationNote: '从这条记录开始标注确信度，与旧口径之间的差异不计为改判。',
        current: '暂无改判记录', compare: '查看同一产业层',
    },
    en: {
        heading: 'How the view evolved', initial: 'Initial view', change: 'Stance change', review: 'Stance held',
        legacy: 'Legacy record', migration: 'Framework migration', facts: 'Fact update', stance: 'Stance commentary',
        collected: 'Published', evidence: 'Evidence', latest: 'Latest update', open: 'View evidence',
        changes: n => 'Changes only · ' + n, all: n => 'All records · ' + n, close: 'Collapse',
        note: 'Note at the time', noNote: 'No note accompanied this record.',
        what: 'What happened', impact: 'Impact on the view', next: 'What to watch',
        order: 'Newest first by stance date or publication date. Only actual changes in stance count, excluding framework migrations.',
        unavailable: 'Research updates could not be verified. Only stance records are shown.',
        missing: 'No matching update for this report. Other records are available below.',
        legacyNote: 'This original view was recorded without a conviction level.',
        migrationNote: 'Conviction tracking began here. Differences from the previous framework are excluded from the change count.',
        current: 'No recorded changes', compare: 'Explore this industry layer',
    }
};

// The ledger treats the interval *starting* at a pre-conviction entry as
// a schema migration (update_verdicts.is_migration). Never promote it to a call.
// Input order within the same date is significant, even at an identical price.
export function buildEvolution(report, validatedUpdates) {
    const history = (report.stanceHistory || []).map((entry, index, source) => {
        const prev = source[index - 1];
        let kind;
        if (!prev || !Object.hasOwn(prev, 'conviction')) {
            kind = !Object.hasOwn(entry, 'conviction') ? 'legacy' : prev ? 'migration' : 'initial';
        }
        else kind = prev.stance === entry.stance ? 'review' : 'change';
        return { id: 'stance-' + index, date: entry.date, kind, entry, prev };
    });
    const updates = (validatedUpdates || []).filter(u => u.reportId === report.id)
        .map(entry => ({ id: 'update-' + entry.id, date: entry.publishedDate, kind: 'update', entry }))
        .sort((a, b) => b.date.localeCompare(a.date));
    const baseline = history.find(event => Object.hasOwn(event.entry, 'conviction'));
    const turns = history.filter(event => event === baseline || event.kind === 'change');
    const records = [...history, ...updates].sort((a, b) => b.date.localeCompare(a.date));
    return { records, turns, layer: report.chainLayer, latest: updates[0], changes: turns.filter(t => t.kind === 'change').length };
}

function dateHtml(date) {
    return `<time datetime="${esc(date)}">${esc(date)}</time>`;
}

function recordHtml({ id, date, kind, entry, prev }, lang, layer) {
    const T = COPY[lang];
    const update = kind === 'update';
    const meta = update
        ? `${T.collected} ${dateHtml(date)} · ${T.evidence} ${dateHtml(entry.evidenceDate)}`
        : dateHtml(date);
    const title = update ? esc(loc(entry.title, lang))
        : (kind === 'change' ? esc(stanceLabel(prev.stance, lang)) + ' → ' : '') +
            stanceChipHtml(entry.stance, entry.conviction, lang);
    const note = loc(entry.note, lang);
    const framework = kind === 'migration' ? T.migrationNote : kind === 'legacy' ? T.legacyNote : '';
    const body = update
        ? `<dl>${[['what', 'change'], ['impact', 'meaning'], ['next', 'next']].map(([label, key]) =>
            `<dt>${T[label]}</dt><dd>${esc(loc(entry[key], lang))}</dd>`).join('')}</dl>
            <div class="evo-links">
                <a class="evo-evidence" href="/invest/research/monitoring-dashboard.html?lang=${lang}#signal-${encodeURIComponent(entry.signalId)}">${T.open} →</a>
                ${layer ? `<a class="evo-evidence" href="/invest/research/coverage-map.html?lang=${lang}#layer-${encodeURIComponent(layer)}">${T.compare} →</a>` : ''}
            </div>`
        : (framework ? `<p>${framework}</p>` : '') +
          (note ? `<dl><dt>${T.note}</dt><dd>${esc(note)}</dd></dl>` : framework ? '' : `<p>${T.noNote}</p>`);
    return `<li class="evo-event evo-${kind}" id="${esc(id)}">
        <details><summary><span class="evo-meta"><b>${update ? T[entry.type] : T[kind]}</b> ${meta}</span>
        <span class="evo-title">${title}</span></summary>${body}</details></li>`;
}

export function evolutionHtml(model, lang, { unavailable = false, missing = false } = {}) {
    const { records, turns, latest, changes } = model;
    const T = COPY[lang];
    const steps = turns.map(({ id, date, entry }) =>
        `<button type="button" class="evo-step rv-tone-${STANCE_TONE[entry.stance] || 'neutral'}" data-record="${id}">
            <strong>${esc(stanceLabel(entry.stance, lang))}</strong>${dateHtml(date)}</button>`);
    return `<div class="evo-head">
        <h2 id="evolutionTitle" tabindex="-1">${T.heading}</h2>
        <div class="evo-buttons">
            ${changes ? `<button type="button" data-history="changes" aria-controls="evolutionRecords" aria-pressed="false">${T.changes(changes)}</button>` : ''}
            <button type="button" data-history="all" aria-controls="evolutionRecords" aria-expanded="false">${T.all(records.length)}</button>
        </div>
    </div>
    ${steps.length ? `<div class="evo-path">${steps.join('<span aria-hidden="true">→</span>')}
        ${changes ? '' : `<span class="evo-held">${T.current}</span>`}</div>` : ''}
    ${latest ? `<button type="button" class="evo-latest" data-record="${esc(latest.id)}">
        <span>${T.latest} · ${dateHtml(latest.date)}　${T.evidence} ${dateHtml(latest.entry.evidenceDate)}</span>
        <strong>${esc(loc(latest.entry.title, lang))} →</strong></button>` : ''}
    ${unavailable || missing ? `<p class="evo-hint" role="status">${unavailable ? T.unavailable : T.missing}</p>` : ''}
    <div id="evolutionRecords" hidden>
        <p class="evo-hint">${T.order}</p>
        <ol>${records.map(event => recordHtml(event, lang, model.layer)).join('')}</ol>
        <button type="button" data-history="close">${T.close} ↑</button>
    </div>`;
}

export function showHistory(root, mode, recordId = '') {
    const panel = root.querySelector('#evolutionRecords');
    if (!panel) return;
    const changesOnly = mode === 'changes' && !!root.querySelector('.evo-change');
    panel.hidden = mode === 'close';
    const latest = root.querySelector('.evo-latest');
    if (latest) latest.hidden = !panel.hidden;
    const showAll = root.querySelector('[data-history="all"]');
    showAll.setAttribute('aria-expanded', String(!panel.hidden && !changesOnly));
    root.querySelector('[data-history="changes"]')?.setAttribute('aria-pressed', String(changesOnly));
    for (const item of panel.querySelectorAll('.evo-event')) {
        item.hidden = changesOnly && !item.classList.contains('evo-change');
    }
    if (mode === 'close') {
        showAll.focus();
        return;
    }
    const target = recordId ? document.getElementById(recordId) : null;
    if (target && panel.contains(target)) {
        target.querySelector('details').open = true;
        target.querySelector('summary').focus({ preventScroll: true });
        // Let the latest evidence and the recorded stance path be read together.
        const start = target.previousElementSibling ? target : root.querySelector('#evolutionTitle');
        start.scrollIntoView({ block: 'start' });
    }
}

export function bindEvolution(root) {
    root.addEventListener('click', event => {
        const button = event.target.closest('button[data-record],button[data-history]');
        if (!button) return;
        const { history, record } = button.dataset;
        const isOpen = !root.querySelector('#evolutionRecords').hidden;
        const filtered = root.querySelector('[data-history="changes"]')?.getAttribute('aria-pressed') === 'true';
        if (history === 'all' && isOpen && !filtered) showHistory(root, 'close');
        else if (history === 'changes' && filtered) showHistory(root, 'all');
        else showHistory(root, history || 'all', record);
    });
}
