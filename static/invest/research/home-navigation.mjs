// Explicit sections take priority over saved filters. Keep older anchor links valid.
const sections = ['news', 'library', 'score'];
const libraryKeys = ['q', 'layer', 'stance', 'letter', 'collection', 'sort'];

export function sectionFor(url) {
    if (['#report-list', '#updateMatches'].includes(url.hash)) return 'library';
    if (['#homeMap', '#homeScorecard', '#scoreRows', '#homeStatus'].includes(url.hash)) return 'score';
    if (['#daily-updates', '#homeWatch', '#homeChanges', '#journalCalendar'].includes(url.hash)) return 'news';
    const view = url.searchParams.get('view');
    if (sections.includes(view)) return view;
    return libraryKeys.some(key => url.searchParams.has(key)) ? 'library' : 'news';
}

export function sectionUrl(current, view, language) {
    const url = new URL(current);
    url.hash = '';
    url.searchParams.set('view', view);
    url.searchParams.set('lang', language);
    return url;
}

// The browser may restore a document before its JSON has arrived. Keep the
// return link and expanded stories on this history entry, never in storage.
function rememberReadingPosition() {
    const main = document.querySelector('main');
    main.addEventListener('click', event => {
        if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
        const link = event.target.closest('a[href]') || event.target.closest('.report-row')?.querySelector('.rt-name');
        const panel = link?.closest('[data-home-panel]');
        if (!panel || link.pathname === location.pathname || link.origin !== location.origin) return;
        const returnTo = {
            href: link.href, linkClass: link.classList[0], top: link.getBoundingClientRect().top,
            stories: [...panel.querySelectorAll('[data-journal-open][open]')].map(el => el.dataset.journalOpen),
            filters: document.getElementById('libraryOptions').open
        };
        history.replaceState({ ...history.state, returnTo }, '');
    });
    const { returnTo, ...state } = history.state || {};
    if (!returnTo) return;
    history.replaceState(state, '');
    const observer = new MutationObserver(() => {
        const panel = main.querySelector('[data-home-panel]:not([hidden])');
        const link = [...panel.querySelectorAll('a[href]')].find(a =>
            a.href === returnTo.href && a.classList[0] === returnTo.linkClass);
        if (!link) return;
        observer.disconnect();
        if (returnTo.filters) document.getElementById('libraryOptions').open = true;
        for (const detail of panel.querySelectorAll('[data-journal-open]')) {
            if (returnTo.stories.includes(detail.dataset.journalOpen)) detail.open = true;
        }
        for (let detail = link.closest('details'); detail; detail = detail.parentElement.closest('details')) {
            detail.open = true;
        }
        requestAnimationFrame(() => {
            if (!link.isConnected) return;
            link.focus({ preventScroll: true });
            window.scrollBy({ top: link.getBoundingClientRect().top - returnTo.top, behavior: 'instant' });
        });
    });
    observer.observe(main, { childList: true, subtree: true });
    // The original item may no longer exist or its data may be unavailable.
    window.addEventListener('pointerdown', () => observer.disconnect(), { once: true });
    window.addEventListener('keydown', () => observer.disconnect(), { once: true });
}

export function bindSections(language, refresh) {
    rememberReadingPosition();
    const nav = document.getElementById('homeNavigation');
    const title = document.getElementById('homeTitle');
    const input = document.getElementById('reportSearch');
    const labels = {
        zh: { news: '研究动态', library: '研究库', score: '判断复盘' },
        en: { news: 'Research updates', library: 'Library', score: 'Track record' }
    };
    const links = nav.querySelectorAll('[data-home-view]');
    const syncLinks = () => {
        for (const link of links) link.href = sectionUrl(location.href, link.dataset.homeView, language());
    };
    let active;
    function show(view) {
        const l = language();
        active = view;
        for (const panel of document.querySelectorAll('[data-home-panel]')) {
            panel.hidden = panel.dataset.homePanel !== view;
        }
        for (const link of links) {
            const key = link.dataset.homeView;
            link.textContent = labels[l][key];
            if (key === view) link.setAttribute('aria-current', 'page');
            else link.removeAttribute('aria-current');
        }
        syncLinks();
        title.textContent = labels[l][view];
        document.title = title.textContent + ' | Atypical Life Club';
        document.getElementById('searchSkip').textContent = l === 'zh' ? '跳到搜索' : 'Skip to search';
        document.getElementById('skipPlot').textContent = l === 'zh' ? '跳到逐项数据' : 'Skip to data';
        refresh(view);
    }
    function navigate(view, searching = false) {
        if (active === view) return;
        const url = sectionUrl(location.href, view, language());
        history.pushState(null, '', url);
        show(view);
        if (!searching) {
            title.focus({ preventScroll: true });
            window.scrollTo(0, 0);
        }
    }

    // Refresh shareable links after the journal or library changes its URL state.
    nav.addEventListener('pointerdown', syncLinks);
    nav.addEventListener('focusin', syncLinks);
    nav.addEventListener('click', event => {
        const link = event.target.closest('[data-home-view]');
        if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
        event.preventDefault();
        navigate(link.dataset.homeView);
    });
    window.addEventListener('research:search', event => {
        if (event.detail.trim()) navigate('library', true);
    });
    input.addEventListener('focus', () => {
        if (input.value.trim()) navigate('library', true);
    });
    const restore = () => show(sectionFor(new URL(location.href)));
    window.addEventListener('popstate', restore);
    new MutationObserver(restore).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
    restore();
}
