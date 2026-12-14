/**
 * Fake fetch for adapter tests. Routes are matched by URL prefix; every call is recorded.
 * @param {Record<string, unknown | { status: number, body?: unknown }>} routes
 */
export function fakeFetch(routes) {
  /** @type {string[]} */
  const calls = [];
  /** @param {string} url */
  async function fetchImpl(url) {
    calls.push(url);
    const prefix = Object.keys(routes).find(p => url.startsWith(p));
    if (!prefix) throw new TypeError(`Unexpected request: ${url}`);
    const route = /** @type {any} */ (routes[prefix]);
    const isResponseSpec = route && typeof route === 'object' && 'status' in route;
    const status = isResponseSpec ? route.status : 200;
    const body = isResponseSpec ? route.body : route;
    return new Response(JSON.stringify(body ?? null), { status, headers: { 'Content-Type': 'application/json' } });
  }
  return { fetchImpl, calls };
}
