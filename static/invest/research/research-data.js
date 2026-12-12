// Share an in-flight request and its parsed payload within one page only.
// Consumers treat the shared JSON as read-only. Failed requests are retryable.
(() => {
    const requests = new Map();
    function get(name) {
        if (!/^[a-z][a-z0-9-]*$/.test(name)) return Promise.reject(new Error('Invalid data source'));
        if (!requests.has(name)) {
            const request = fetch(`/invest/research/data/${name}.json`, { cache: 'no-store' })
                .then(response => {
                    if (!response.ok) throw Object.assign(new Error(`${name}: HTTP ${response.status}`), { status: response.status });
                    return response.json();
                })
                .catch(error => {
                    requests.delete(name);
                    throw error;
                });
            requests.set(name, request);
        }
        return requests.get(name);
    }
    window.ResearchData = { get };
})();
