// Site shell shared by every page: locale, translations, menu, theme and language switch.
import { createI18n, resolveLocale, LOCALES } from '../i18n/index.js';
import { applyTranslations } from './i18n-dom.js';
import { byId } from './dom.js';

/** @typedef {import('../ports.js').KeyValueStore} KeyValueStore */
/** @typedef {import('../i18n/index.js').I18n} I18n */

// Existing key names are kept so saved preferences survive (CLAUDE.md, Gotchas)
const THEME_KEY = 'tema';
const LOCALE_KEY = 'dil';

function setUpMenu() {
  const button = byId('menuBtn');
  const nav = byId('mainNav');
  /** @param {boolean} open */
  const setOpen = open => {
    nav.classList.toggle('open', open);
    button.setAttribute('aria-expanded', String(open));
  };
  button.addEventListener('click', () => setOpen(!nav.classList.contains('open')));
  nav.addEventListener('keydown', (/** @type {KeyboardEvent} */ event) => {
    if (event.key === 'Escape' && nav.classList.contains('open')) {
      setOpen(false);
      button.focus();
    }
  });
}

/** @param {KeyValueStore} store */
function setUpTheme(store) {
  const button = byId('themeBtn');
  const root = document.documentElement;
  const system = matchMedia('(prefers-color-scheme: dark)');
  const sync = () => button.setAttribute('aria-pressed', String(root.classList.contains('dark')));
  sync();
  button.addEventListener('click', () => {
    const dark = root.classList.toggle('dark');
    store.set(THEME_KEY, dark ? 'dark' : 'light');
    sync();
  });
  // Follow system changes until the visitor picks a theme explicitly
  system.addEventListener('change', event => {
    if (store.get(THEME_KEY)) return;
    root.classList.toggle('dark', event.matches);
    sync();
  });
}

/** @param {I18n} i18n */
function setUpLanguageSwitch(i18n) {
  const link = /** @type {HTMLAnchorElement} */ (byId('langSwitch'));
  const other = LOCALES.find(locale => locale !== i18n.locale) ?? i18n.locale;
  // Built from the current URL on every click, so page state (?q=, #hash) carries over
  const updateHref = () => {
    const url = new URL(location.href);
    url.searchParams.set('lang', other);
    link.href = url.href;
  };
  updateHref();
  link.addEventListener('click', updateHref);
  link.hreflang = other;
  link.lang = other; // the label is written in the target language (WCAG 3.1.2)
}

/**
 * Resolves the locale (?lang=, saved preference, default), translates the static markup and
 * wires the header controls. Call once per page, before rendering anything.
 * @param {KeyValueStore} store
 * @returns {I18n}
 */
export function initShell(store) {
  const requested = new URLSearchParams(location.search).get('lang');
  const i18n = createI18n(resolveLocale(requested, store.get(LOCALE_KEY)));
  store.set(LOCALE_KEY, i18n.locale);
  document.documentElement.lang = i18n.locale;
  applyTranslations(document, i18n.t);
  setUpMenu();
  setUpTheme(store);
  setUpLanguageSwitch(i18n);
  return i18n;
}
