/**
 * Translates static markup. `data-i18n="key"` replaces the text content; `data-i18n-attr`
 * sets attributes, e.g. `data-i18n-attr="aria-label:nav.toggle;title:nav.toggle"`.
 * The HTML keeps the Turkish text, so pages are complete without JavaScript.
 * @param {ParentNode} root
 * @param {(key: string) => string} t
 */
export function applyTranslations(root, t) {
  for (const node of root.querySelectorAll('[data-i18n]')) {
    node.textContent = t(/** @type {HTMLElement} */ (node).dataset.i18n ?? '');
  }
  for (const node of root.querySelectorAll('[data-i18n-attr]')) {
    for (const pair of (/** @type {HTMLElement} */ (node).dataset.i18nAttr ?? '').split(';')) {
      const [attribute, key] = pair.split(':').map(part => part.trim());
      node.setAttribute(attribute, t(key));
    }
  }
}
