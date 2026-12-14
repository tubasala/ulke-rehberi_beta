// DOM helpers. Content is written with textContent only (innerHTML is banned by lint).

/**
 * @param {string} id
 * @returns {any} The element; pages own their markup, so a missing id is a programming error
 */
export function byId(id) {
  const node = document.getElementById(id);
  if (!node) throw new Error(`Missing element #${id}`);
  return node;
}

/**
 * @template {keyof HTMLElementTagNameMap} K
 * @param {K} tag
 * @param {string|null} [text]
 * @param {string} [className]
 * @returns {HTMLElementTagNameMap[K]}
 */
export function el(tag, text, className) {
  const node = document.createElement(tag);
  if (text != null) node.textContent = text;
  if (className) node.className = className;
  return node;
}

/**
 * Link that opens in a new tab without giving the target page access to window.opener.
 * @param {string} href
 * @param {string} text
 * @param {string} [className]
 */
export function externalLink(href, text, className) {
  const link = el('a', text, className);
  link.href = href;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  return link;
}

/**
 * @param {string} src
 * @param {string} alt Empty string for a decorative image
 * @param {{ lazy?: boolean, className?: string }} [options]
 */
export function image(src, alt, { lazy = false, className } = {}) {
  const img = el('img', null, className);
  img.src = src;
  img.alt = alt;
  img.decoding = 'async';
  if (lazy) img.loading = 'lazy';
  return img;
}
