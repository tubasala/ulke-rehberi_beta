/** @typedef {(input: string, init?: RequestInit) => Promise<Response>} FetchLike */

const DEFAULT_TIMEOUT_MS = 8000;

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
 * @param {{ fetch?: FetchLike, timeoutMs?: number }} [options]
 * @returns {Promise<any>}
 */
export async function fetchJson(url, { fetch = globalThis.fetch.bind(globalThis), timeoutMs = DEFAULT_TIMEOUT_MS } = {}) {
  // `fetch` is the browser's fetch unless a test passes a fake one
  const response = await fetch(url, { signal: AbortSignal.timeout(timeoutMs), headers: { Accept: 'application/json' } });
  if (!response.ok) throw new HttpError(url, response.status);
  return response.json();
}
