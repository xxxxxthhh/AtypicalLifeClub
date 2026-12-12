// Publication records come from approved research reviews, never frontend diffs.
// Historical publication dates and IDs are preserved in both supported modes.
const TEXT = {
    zh: {
        title: '研究更新', published: '收录', calendar: '换日期或类型',
        preview: '历史内容预览 · 展示已有研究更新，保留原始发布日期。',
        date: '收录日期', type: '更新类型', all: '全部类型', facts: '事实更新', stance: '判断调整',
        change: '发生了什么', meaning: '对原判断的影响', next: '下一步看什么',
        read: '变化与下一步', report: '阅读报告', evidence: '证据记录', evidenceDate: '证据',
        evolution: '看判断演变', others: '同日收录', more: n => `再看 ${n} 条`, less: '收起更多更新',
        live: '已审核发布的研究更新，按收录日期统计（UTC+8）。',
        unpublished: '这一天尚无已发布的研究更新。',
        fallback: '今天暂无收录，已选最近的收录日。',
        latest: '查看最近收录', latestMatch: '查看此类型最近一次收录',
        empty: '这一天没有符合筛选条件的更新。',
        error: '研究更新暂时无法加载，请稍后重试。',
        count: n => `${n} 条更新`, week: '一周收录', subjects: n => `涉及 ${n} 个标的`,
        hint: '柱高表示全部类型的收录条数，选择日期可查看详情。',
    },
    en: {
        title: 'Research updates', published: 'Published', calendar: 'Date & type',
        preview: 'Historical preview · Existing research updates with their original publication dates.',
        date: 'Publication date', type: 'Update type', all: 'All types', facts: 'Facts', stance: 'Stance changes',
        change: 'What changed', meaning: 'Why it matters', next: 'What to watch',
        read: 'Changes & next steps', report: 'Read report', evidence: 'Evidence', evidenceDate: 'Evidence',
        evolution: 'View timeline', others: 'Also published', more: n => `Show ${n} more`, less: 'Show fewer updates',
        live: 'Reviewed and published research updates, by publication date (UTC+8).',
        unpublished: 'No research updates have been published for this day.',
        fallback: 'No updates today. Showing the most recent publication day.',
        latest: 'Show latest updates', latestMatch: 'See latest of this type',
        empty: 'No updates match this date and filter.',
        error: 'Research updates could not be loaded. Please try again later.',
        count: n => `${n} update${n === 1 ? '' : 's'}`, week: 'Weekly updates',
        subjects: n => `across ${n} report${n === 1 ? '' : 's'}`,
        hint: 'Bars count all update types. Choose a day to read its updates.',
    },
};
const esc = value => String(value).replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
})[char]);

function isDate(value) {
    return typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value)
        && Number.isFinite(Date.parse(`${value}T00:00:00Z`))
        && new Date(`${value}T00:00:00Z`).toISOString().slice(0, 10) === value;
}

const isRecord = value => value !== null && typeof value === 'object' && !Array.isArray(value);
const isId = value => typeof value === 'string' && /^[A-Za-z0-9][A-Za-z0-9_-]*$/.test(value);

export function validateUpdates(payload, reports, signals) {
    if (!isRecord(payload) || payload.schemaVersion !== 1
        || !['historical-preview', 'live'].includes(payload.mode) || !Array.isArray(payload.entries)) {
        throw new Error('Invalid daily-updates payload');
    }
    if (!Array.isArray(reports) || !Array.isArray(signals)
        || reports.some(report => !isRecord(report) || !isId(report.id))
        || signals.some(signal => !isRecord(signal) || !isId(signal.id))) {
        throw new Error('Invalid source catalogs');
    }
    const reportIds = new Set(reports.map(report => report.id));
    const signalMap = new Map(signals.map(signal => [signal.id, signal]));
    if (reportIds.size !== reports.length || signalMap.size !== signals.length) {
        throw new Error('Duplicate source id');
    }
    const ids = new Set();
    for (const entry of payload.entries) {
        if (!isRecord(entry) || !isId(entry.id) || ids.has(entry.id)) {
            throw new Error('Invalid or duplicate update id');
        }
        ids.add(entry.id);
        if (!isId(entry.reportId) || !isId(entry.signalId)) {
            throw new Error(`Invalid source id: ${entry.id}`);
        }
        if (!isDate(entry.publishedDate) || !isDate(entry.evidenceDate) || entry.evidenceDate > entry.publishedDate) {
            throw new Error(`Invalid dates: ${entry.id}`);
        }
        const signal = signalMap.get(entry.signalId);
        if (!reportIds.has(entry.reportId) || !Array.isArray(signal?.reportIds)
            || !signal.reportIds.includes(entry.reportId)
            || signal.date !== entry.evidenceDate) throw new Error(`Invalid source reference: ${entry.id}`);
        if (!['facts', 'stance'].includes(entry.type)) throw new Error(`Invalid type: ${entry.id}`);
        for (const field of ['company', 'ticker']) {
            if (typeof entry[field] !== 'string' || !entry[field].trim()) throw new Error(`Missing ${field}`);
        }
        for (const field of ['title', 'change', 'meaning', 'next']) {
            for (const lang of ['zh', 'en']) {
                if (!isRecord(entry[field]) || typeof entry[field][lang] !== 'string' || !entry[field][lang].trim()) {
                    throw new Error(`Missing ${field}.${lang}`);
                }
            }
        }
    }
    return payload.entries;
}

export function selectUpdates(entries, date, type = 'all') {
    return entries.filter(entry => entry.publishedDate === date && (type === 'all' || entry.type === type));
}

export function shanghaiDate(now = new Date()) {
    const parts = new Intl.DateTimeFormat('en', {
        timeZone: 'Asia/Shanghai', year: 'numeric', month: '2-digit', day: '2-digit',
    }).formatToParts(now);
    const part = type => parts.find(item => item.type === type).value;
    return `${part('year')}-${part('month')}-${part('day')}`;
}

const TYPES = ['all', 'facts', 'stance'];

function shiftDay(day, offset) {
    const date = new Date(day + 'T00:00:00Z');
    date.setUTCDate(date.getUTCDate() + offset);
    return date.toISOString().slice(0, 10);
}

// The homepage may start with the last published day. A specific requested
// day, including an empty one, must never silently inherit a different issue.
export function journalState(entries, mode, query, now) {
    const params = new URLSearchParams(query);
    const requested = params.get('date');
    const type = params.get('type');
    const today = mode === 'live' ? shanghaiDate(now) : '';
    const latest = entries.reduce((day, {publishedDate: d}) =>
        d > day && (!today || d <= today) ? d : day, '');
    const explicit = isDate(requested) && requested <= (today || latest);
    return {
        mode, now, date: explicit ? requested : latest || today,
        type: TYPES.includes(type) ? type : 'all',
        fallback: !explicit && Boolean(today && latest && latest < today),
    };
}

function orderUpdates(a, b) {
    return Number(b.type === 'stance') - Number(a.type === 'stance')
        || b.evidenceDate.localeCompare(a.evidenceDate)
        || a.ticker.localeCompare(b.ticker, 'en')
        || a.id.localeCompare(b.id, 'en');
}

function renderCalendar(entries, dates, {lang, date, type, today, live}) {
    const t = TEXT[lang];
    const end = today || dates[0];
    // When browsing the archive use the seven calendar days ending at that issue.
    const through = end && date < shiftDay(end, -6) ? date : end;
    const days = through ? Array.from({length: 7}, (_, i) => shiftDay(through, i - 6)) : [];
    const week = entries.filter(item => days.includes(item.publishedDate));
    const counts = new Map(dates.map(day => [day, 0]));
    for (const {publishedDate} of entries) counts.set(publishedDate, (counts.get(publishedDate) || 0) + 1);
    const max = Math.max(1, ...days.map(day => counts.get(day) || 0));
    const bars = days.map(day => {
        const n = counts.get(day) || 0;
        return `<button type="button" data-journal-day="${day}" aria-pressed="${day === date}" aria-label="${day} · ${t.count(n)}">
            <span>${n}</span><i aria-hidden="true" style="height:${n / max * 3.75}rem"></i>
            <span>${day.slice(-2)}${lang === 'zh' ? '日' : ''}</span></button>`;
    }).join('');
    const options = dates.map(day => `<option value="${day}"${day === date ? ' selected' : ''}>${day} · ${t.count(counts.get(day))}</option>`).join('');
    return `<div class="journal-controls">
        ${days.length ? `<div class="journal-week-head"><h2>${t.week}</h2><span>${days[0].slice(5)} – ${through.slice(5)}</span></div>
            <p class="journal-total">${t.count(week.length)} · ${t.subjects(new Set(week.map(u => u.reportId)).size)}</p>
            <div class="journal-bars" role="group" aria-label="${t.week}">${bars}</div>
            <p class="journal-note">${t.hint}</p>` : ''}
        <label>${t.date}<select data-journal-date${dates.length ? '' : ' disabled'}>${options}</select></label>
        <div class="journal-types" role="group" aria-label="${t.type}">
            ${TYPES.map(key => `<button type="button" data-journal-type="${key}" aria-pressed="${key === type}">${t[key]}</button>`).join('')}
        </div>
        <p class="journal-note">${live ? t.live : t.preview}</p>
    </div>`;
}

function renderEntry(entry, lang, lead, open) {
    const t = TEXT[lang];
    const heading = esc(entry.title[lang]);
    const report = `/invest/research/reports/view.html?id=${encodeURIComponent(entry.reportId)}&lang=${lang}`;
    const evolution = `${report}&update=${encodeURIComponent(entry.id)}#evolution`;
    const evidence = `/invest/research/monitoring-dashboard.html?lang=${lang}#signal-${encodeURIComponent(entry.signalId)}`;
    const links = `<div class="journal-links">
        <a class="journal-trace" href="${esc(evolution)}" aria-label="${t.evolution} · ${heading}">${t.evolution} →</a>
        <a href="${esc(report)}" aria-label="${t.report} · ${esc(entry.ticker)}">${t.report}</a>
        <a href="${esc(evidence)}" aria-label="${t.evidence} · ${heading}">${t.evidence}</a></div>`;
    const fields = lead ? ['change', 'next'] : ['change', 'meaning', 'next'];
    const content = `<dl>${fields.map(field => `<div><dt>${t[field]}</dt><dd>${esc(entry[field][lang])}</dd></div>`).join('')}</dl>`;
    const metadata = `<span class="journal-meta"><b>${esc(entry.ticker)}</b>
        ${lead ? `<span>${esc(entry.company)}</span>` : ''}
        <span>${t[entry.type]}</span><span>${t.evidenceDate} <time>${esc(entry.evidenceDate)}</time></span></span>`;
    const id = esc(entry.id);
    const details = `<details data-journal-open="${id}"${open?.has(entry.id) ? ' open' : ''}>`;
    return `<article class="journal-card ${lead ? 'journal-lead' : 'journal-row'}" data-update-id="${id}">
        ${lead ? `<h2 id="daily-updates-title" tabindex="-1">${heading}</h2>${metadata}
            <p class="journal-meaning">${esc(entry.meaning[lang])}</p>
            <div class="journal-actions">${details}<summary>${t.read}</summary>${content}</details>${links}</div>`
        : `${details}<summary><span class="journal-row-title">${heading}</span>${metadata}</summary>
            ${content}${links}</details>`}
    </article>`;
}

function renderJournal(entries, state) {
    const lang = state.lang === 'zh' ? 'zh' : 'en';
    const t = TEXT[lang];
    const live = state.mode === 'live';
    const today = live ? shanghaiDate(state.now) : '';
    const issues = live ? entries.filter(u => u.publishedDate <= today) : entries;
    const dates = new Set(issues.map(u => u.publishedDate));
    if (live) dates.add(today);
    const latest = [...dates].sort().at(-1);
    const date = isDate(state.date) && state.date <= latest ? state.date : latest;
    if (date) dates.add(date);
    const type = TYPES.includes(state.type) ? state.type : 'all';
    const selected = selectUpdates(issues, date, type).sort(orderUpdates);
    const calendar = renderCalendar(issues, [...dates].sort().reverse(), {lang, date, type, today, live});
    const count = `<div class="journal-heading" role="status">
        ${date ? `<strong>${t.published} <time>${date}</time></strong>` : ''}
        <span>${type === 'all' ? '' : t[type] + ' · '}${t.count(selected.length)}</span>
        <button type="button" data-journal-controls>${t.calendar} ↓</button>
    </div>`;
    let main = count;
    if (state.fallback && date < today) main += `<p class="journal-preview">${t.fallback}</p>`;
    if (!selected.length) {
        const unpublished = live && !selectUpdates(issues, date).length;
        const match = issues.filter(u => type === 'all' || u.type === type).map(u => u.publishedDate).sort().at(-1);
        main += `<h2 id="daily-updates-title" tabindex="-1">${t.title}</h2><p role="status">${unpublished ? t.unpublished : t.empty}</p>
            ${match ? `<button type="button" data-journal-day="${match}">${type === 'all' ? t.latest : t.latestMatch} · ${match} →</button>` : ''}`;
    } else {
        const row = entry => renderEntry(entry, lang, false, state.open);
        main += renderEntry(selected[0], lang, true, state.open);
        if (selected.length > 1) {
            main += `<h3 class="journal-others">${t.others} <span>${selected.length - 1}</span></h3>`
                + selected.slice(1, 3).map(row).join('');
        }
        if (selected.length > 3) {
            main += `<details class="journal-more" data-journal-open="@more"${state.open?.has('@more') ? ' open' : ''}>
                <summary><span>${t.more(selected.length - 3)} ↓</span><span>${t.less} ↑</span></summary>
                ${selected.slice(3).map(row).join('')}</details>`;
        }
    }
    return {main, calendar};
}

export function renderUpdates(entries, state) {
    const {main, calendar} = renderJournal(entries, state);
    return main + calendar;
}

async function loadData(name) {
    if (globalThis.window?.ResearchData) return window.ResearchData.get(name);
    const response = await fetch(`/invest/research/data/${name}.json`, {cache: 'no-store'});
    if (!response.ok) throw new Error(`${name}: HTTP ${response.status}`);
    return response.json();
}

export async function mountUpdates(root) {
    const language = () => document.documentElement.lang.startsWith('zh') ? 'zh' : 'en';
    const calendar = document.getElementById?.('journalCalendar');
    const controls = calendar || root;
    const notify = detail => globalThis.window?.dispatchEvent(new CustomEvent('research:updates', {detail}));
    let entries, state, mode;
    const draw = () => {
        const html = renderJournal(entries, state);
        root.innerHTML = calendar ? html.main : html.main + html.calendar;
        if (calendar) calendar.innerHTML = html.calendar;
    };
    const readLocation = () => {
        const next = {...journalState(entries, mode, globalThis.window?.location?.search), lang: language()};
        // Navigating between sections should not collapse expanded stories.
        if (state && ['date', 'type', 'lang', 'fallback'].every(key => state[key] === next[key])) return;
        state = next;
        draw();
    };
    try {
        const data = await Promise.all(['daily-updates', 'reports', 'signals'].map(loadData));
        entries = validateUpdates(...data);
        mode = data[0].mode;
    } catch (error) {
        console.error('Daily research updates:', error);
        const showError = () => {
            const t = TEXT[language()];
            root.innerHTML = `<h2 id="daily-updates-title">${t.title}</h2><p role="status">${t.error}</p>`;
            if (calendar) calendar.innerHTML = '';
        };
        showError();
        notify(null);
        new MutationObserver(showError).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
        return;
    }
    readLocation();
    notify(entries);
    globalThis.window?.addEventListener('popstate', readLocation);
    const choose = (key, value, selector) => {
        state[key] = value;
        state.open = null;
        if (key === 'date') state.fallback = false;
        if (globalThis.window?.history) {
            const url = new URL(window.location.href);
            if (key === 'type' && value === 'all') url.searchParams.delete(key);
            else url.searchParams.set(key, value);
            window.history.replaceState(window.history.state, '', url);
        }
        draw();
        if (!selector || globalThis.window?.matchMedia?.('(max-width: 800px)').matches) {
            root.querySelector('#daily-updates-title').focus({preventScroll: true});
            root.scrollIntoView({block: 'start'});
        } else {
            controls.querySelector(selector).focus();
        }
    };
    controls.addEventListener('change', event => {
        if (event.target.matches('[data-journal-date]')) choose('date', event.target.value, '[data-journal-date]');
    });
    const handleClick = event => {
        const button = event.target.closest('button');
        if (!button) return;
        const {journalType, journalDay, journalControls} = button.dataset;
        if (journalType) choose('type', journalType, `[data-journal-type="${journalType}"]`);
        if (journalDay) choose('date', journalDay, button.closest('.journal-bars') ? `[data-journal-day="${journalDay}"]` : '');
        if (journalControls !== undefined) {
            const select = controls.querySelector('[data-journal-date]');
            select.focus({preventScroll: true});
            select.scrollIntoView({block: 'center'});
        }
    };
    root.addEventListener('click', handleClick);
    if (calendar) calendar.addEventListener('click', handleClick);
    new MutationObserver(() => {
        const lang = language();
        if (state.lang === lang) return;
        state.lang = lang;
        state.open = new Set(Array.from(root.querySelectorAll?.('[data-journal-open][open]') || [], el => el.dataset.journalOpen));
        draw();
    }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
}

if (typeof document !== 'undefined') {
    const root = document.getElementById('daily-updates');
    if (root) void mountUpdates(root);
}
