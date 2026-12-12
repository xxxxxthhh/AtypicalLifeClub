// Keep journal mentions separate: a headline can name another issuer.
(function () {
    const defaults = {
        query: '', collection: 'all', stance: 'all', layer: 'all', letter: 'all', sort: 'updated'
    };
    const valid = {
        collection: /^(all|chain|library|review)$/,
        stance: /^(all|bullish|constructive|neutral-watch|cautious|high-risk-watch|bearish-avoid)$/,
        layer: /^[a-z0-9-]+$/,
        letter: /^(all|[A-Z#])$/,
        sort: /^(updated|relative|stance|ticker)$/
    };

    function readFilters(params) {
        const state = { ...defaults, query: params.get('q') || '' };
        for (const [key, pattern] of Object.entries(valid)) {
            const value = params.get(key);
            if (value && pattern.test(value)) state[key] = value;
        }
        return state;
    }

    function writeFilters(params, state) {
        for (const [key, defaultValue] of Object.entries(defaults)) {
            const param = key === 'query' ? 'q' : key;
            if (state[key] === defaultValue) params.delete(param);
            else params.set(param, state[key]);
        }
    }

    const normalize = (value) => String(value || '').normalize('NFKC').toLowerCase().trim();

    function search(reports, entries, layers, query) {
        const needle = normalize(query);
        const direct = [];
        const topics = [];
        const mentions = [];
        if (!needle) return { direct: reports, topics, mentions };

        const matches = (value) => normalize(value).includes(needle);
        const grouped = new Map();
        for (const entry of entries) {
            if (![entry.title.zh, entry.title.en].some(matches)) continue;
            if (!grouped.has(entry.reportId)) grouped.set(entry.reportId, []);
            grouped.get(entry.reportId).push(entry);
        }
        // Reports have already been filtered and sorted. Their order and scope
        // apply equally to direct hits, topic hits and linked update groups.
        for (const report of reports) {
            const layer = layers.get(report.chainLayer);
            if ([report.ticker, report.priceSymbol, report.company, report.title, report.titleEn, report.id].some(matches)) {
                direct.push(report);
            } else if ([layer?.zh, layer?.en, ...(report.tags || []), ...(report.tagsEn || [])].some(matches)) {
                topics.push(report);
            }
            const updates = grouped.get(report.id);
            if (updates) {
                updates.sort((a, b) => b.publishedDate.localeCompare(a.publishedDate));
                mentions.push({ report, updates });
            }
        }
        return { direct, topics, mentions };
    }

    window.ResearchLibrary = { readFilters, writeFilters, search };
})();
