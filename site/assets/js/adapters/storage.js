import { LEGACY_STORAGE_KEYS } from '../core/storage-keys.js';

/** @typedef {import('../ports.js').KeyValueStore} KeyValueStore */

/**
 * Moves values saved under the old Turkish key names to the English ones, so visitors keep
 * their theme, language, best score and draft. An English key that already exists wins.
 * @param {Storage} storage
 */
function migrateLegacyKeys(storage) {
  for (const [legacyKey, key] of Object.entries(LEGACY_STORAGE_KEYS)) {
    const value = storage.getItem(legacyKey);
    if (value === null) continue;
    if (storage.getItem(key) === null) storage.setItem(key, value);
    storage.removeItem(legacyKey);
  }
}

/**
 * localStorage that never throws. Browsers throw on access when storage is blocked (cookies
 * disabled) or full; a preference that cannot be saved must not break the page.
 * @param {() => Storage} [getStorage] Deferred so that merely reading `localStorage` can throw safely
 * @returns {KeyValueStore}
 */
export function createLocalStore(getStorage = () => globalThis.localStorage) {
  try { migrateLegacyKeys(getStorage()); } catch { /* storage blocked: nothing to migrate */ }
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
