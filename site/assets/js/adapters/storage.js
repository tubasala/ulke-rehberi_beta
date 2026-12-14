/** @typedef {import('../ports.js').KeyValueStore} KeyValueStore */

/**
 * localStorage that never throws. Browsers throw on access when storage is blocked (cookies
 * disabled) or full; a preference that cannot be saved must not break the page.
 * @param {() => Storage} [getStorage] Deferred so that merely reading `localStorage` can throw safely
 * @returns {KeyValueStore}
 */
export function createLocalStore(getStorage = () => globalThis.localStorage) {
  return {
    get(key) {
      try { return getStorage().getItem(key); } catch { return null; }
    },
    set(key, value) {
      try { getStorage().setItem(key, value); } catch { /* preference lasts for this visit only */ }
    },
    remove(key) {
      try { getStorage().removeItem(key); } catch { /* nothing to remove */ }
    }
  };
}
