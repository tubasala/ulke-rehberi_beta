/** @typedef {(input: string, init?: RequestInit) => Promise<Response>} FetchLike */

export const DEFAULT_TIMEOUT_MS = 8000;

export class HttpError extends Error {
  /**
   * @param {string} url
   * @param {number} status
   */
  constructor(url, status) {
    super(`HTTP ${status} for ${url}`);
    this.name = 'HttpError';
    this.status = status;
  }
}

/**
 * GET a JSON document. Fails on non-2xx status and after `timeoutMs`, so a slow third-party
 * API cannot leave the UI on "loading" forever.
 * @param {string} url
 * @param {{ fetchImpl?: FetchLike, timeoutMs?: number }} [options]
 * @returns {Promise<any>}
 */
export async function fetchJson(url, { fetchImpl = globalThis.fetch.bind(globalThis), timeoutMs = DEFAULT_TIMEOUT_MS } = {}) {
  const res = await fetchImpl(url, { signal: AbortSignal.timeout(timeoutMs), headers: { Accept: 'application/json' } });
  if (!res.ok) throw new HttpError(url, res.status);
  return res.json();
}
