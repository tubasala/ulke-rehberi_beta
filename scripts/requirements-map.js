// Where each CEN303 requirement is met, located by searching the code, so the README's file and
// line references ("Grid: css/style.css, 120. satır") are generated instead of typed by hand.
// `npm run readme` rewrites the table; tests/unit/readme.test.js fails when it is out of date.
import { readFileSync } from 'node:fs';

/**
 * @typedef {object} Location
 * @property {string} file Path from the repository root
 * @property {string} find Text on the line to point at (first match)
 * @property {string} [after] Start searching after the first line containing this text
 * @property {string} [label] Short description shown next to the link
 */

/** @typedef {{ group: string, requirement: string, where: Location[] }} Requirement */

/** @type {Requirement[]} */
export const REQUIREMENTS = [
  { group: 'HTML', requirement: 'En az 3 ayrı sayfa ve tüm sayfalarda ortak gezinme menüsü', where: [
    { file: 'index.html', find: '<nav id="mainNav"', label: 'menü (5 sayfada aynı)' },
    { file: 'countries.html', find: '<nav id="mainNav"' },
    { file: 'quiz.html', find: '<nav id="mainNav"' },
    { file: 'compare.html', find: '<nav id="mainNav"' },
    { file: 'contact.html', find: '<nav id="mainNav"' }] },
  { group: 'HTML', requirement: 'Anlamsal etiketler: header, nav, main, section, article, footer', where: [
    { file: 'index.html', find: '<header class="site-header">', label: 'header' },
    { file: 'index.html', find: '<main id="main"', label: 'main' },
    { file: 'index.html', find: '<section class="hero"', label: 'section' },
    { file: 'index.html', find: '<article id="dailyCard"', label: 'article' },
    { file: 'index.html', find: '<footer class="site-footer">', label: 'footer' }] },
  { group: 'HTML', requirement: 'meta viewport etiketi', where: [
    { file: 'index.html', find: 'name="viewport"' }] },
  { group: 'HTML', requirement: 'Doğrulama nitelikli form (required, type="email", minlength)', where: [
    { file: 'contact.html', find: 'type="text" required minlength="2"', label: 'required, minlength' },
    { file: 'contact.html', find: 'type="email" required', label: 'type="email"' }] },
  { group: 'HTML', requirement: 'Görsellerde anlamlı alt metin', where: [
    { file: 'quiz.html', find: 'alt="Tahmin edilecek bayrak"', label: 'statik' },
    { file: 'js/ui/countries-page.js', find: "t('common.flagAlt'", label: 'dinamik (ör. "Almanya bayrağı")' }] },
  { group: 'CSS', requirement: 'Tek bir harici stil dosyası', where: [
    { file: 'index.html', find: 'href="css/style.css"' }] },
  { group: 'CSS', requirement: 'Flexbox', where: [
    { file: 'css/style.css', after: '.site-header {', find: 'display: flex;', label: '.site-header' }] },
  { group: 'CSS', requirement: 'CSS Grid', where: [
    { file: 'css/style.css', after: '.grid {', find: 'display: grid;', label: '.grid (ülke kartları)' },
    { file: 'css/style.css', after: '.hero-inner {', find: 'display: grid;', label: '.hero-inner' }] },
  { group: 'CSS', requirement: 'En az iki kırılma noktalı medya sorgusu (telefon, tablet, masaüstü)', where: [
    { file: 'css/style.css', find: '@media (width <= 900px)', label: 'tablet' },
    { file: 'css/style.css', find: '@media (width <= 600px)', label: 'telefon' }] },
  { group: 'CSS', requirement: 'Mobilde açılıp kapanan menü', where: [
    { file: 'css/style.css', find: '.main-nav.open {', label: 'CSS' },
    { file: 'js/ui/shell.js', find: "nav.classList.toggle('open', open)", label: 'JS' }] },
  { group: 'CSS', requirement: 'CSS değişkenleri (:root)', where: [
    { file: 'css/style.css', find: ':root {' }] },
  { group: 'CSS', requirement: 'Geçiş (transition) ve animasyon', where: [
    { file: 'css/style.css', after: '.btn {', find: 'transition:', label: 'transition' },
    { file: 'css/style.css', find: '@keyframes pop', label: '@keyframes' }] },
  { group: 'CSS', requirement: ':hover ve :focus durumları', where: [
    { file: 'css/style.css', find: '.btn:hover {', label: ':hover' },
    { file: 'css/style.css', find: ':focus-visible {', label: ':focus-visible' },
    { file: 'css/style.css', find: '.skip-link:focus {', label: ':focus' }] },
  { group: 'JavaScript: DOM ve olaylar', requirement: 'Harici .js dosyası, satır içi olay (onclick) yok', where: [
    { file: 'index.html', find: '<script type="module" src="js/pages/home.js">' }] },
  { group: 'JavaScript: DOM ve olaylar', requirement: 'addEventListener ile en az 3 farklı olay', where: [
    { file: 'js/ui/shell.js', find: "button.addEventListener('click'", label: 'click' },
    { file: 'js/ui/countries-page.js', find: "addEventListener('input'", label: 'input' },
    { file: 'js/ui/countries-page.js', find: "addEventListener('change'", label: 'change' },
    { file: 'js/ui/contact-page.js', find: "form.addEventListener('submit'", label: 'submit' },
    { file: 'js/ui/shell.js', find: "addEventListener('keydown'", label: 'keydown' }] },
  { group: 'JavaScript: DOM ve olaylar', requirement: 'JSON verisinden createElement ile dinamik öğeler', where: [
    { file: 'js/ui/dom.js', find: 'document.createElement(tag)', label: 'el()' },
    { file: 'js/ui/countries-page.js', find: 'function card(country)', label: 'ülke kartı' }] },
  { group: 'JavaScript: DOM ve olaylar', requirement: 'Arama veya filtreleme', where: [
    { file: 'js/core/countries.js', find: 'export function filterCountries', label: 'arama + kıta filtresi' },
    { file: 'js/core/countries.js', find: 'export function sortCountries', label: 'sıralama' }] },
  { group: 'JavaScript: DOM ve olaylar', requirement: 'classList ile görünüm değiştirme (karanlık mod, menü)', where: [
    { file: 'js/ui/shell.js', find: "root.classList.toggle('dark')", label: 'karanlık mod' }] },
  { group: 'JavaScript: veri', requirement: 'fetch ve async/await ile veri çekme (data.json ve ücretsiz API)', where: [
    { file: 'js/adapters/http.js', find: 'const response = await fetch(url', label: 'await fetch(...)' },
    { file: 'js/adapters/country-repository.js', find: "url = 'data.json'", label: 'data.json' },
    { file: 'js/adapters/open-meteo.js', find: 'const FORECAST', label: 'Open-Meteo API' }] },
  { group: 'JavaScript: veri', requirement: 'Yükleniyor ve hata durumlarının ekranda gösterilmesi', where: [
    { file: 'countries.html', find: 'data-i18n="countries.loading"', label: 'yükleniyor' },
    { file: 'js/ui/countries-page.js', find: "t('common.loadError')", label: 'hata' }] },
  { group: 'JavaScript: veri', requirement: 'localStorage ile bilgi saklama (tema, dil, form taslağı, en yüksek puan)', where: [
    { file: 'js/adapters/storage.js', find: 'getStorage().setItem(key, value)', label: 'kayıt' },
    { file: 'js/core/storage-keys.js', find: 'export const STORAGE_KEYS', label: 'anahtarlar' }] },
  { group: 'JavaScript: form', requirement: 'Gönderimde JavaScript ile doğrulama (preventDefault)', where: [
    { file: 'js/ui/contact-page.js', find: 'event.preventDefault()' }] },
  { group: 'JavaScript: form', requirement: 'Hata mesajları ilgili alanın yanında', where: [
    { file: 'contact.html', find: '<span id="nameError"', label: 'HTML' },
    { file: 'js/ui/contact-page.js', find: 'function showError', label: 'JS' }] },
  { group: 'JavaScript: form', requirement: 'Başarılı gönderimde geri bildirim', where: [
    { file: 'js/ui/contact-page.js', find: "t('contact.success')" }] },
  { group: 'Güvenli kodlama', requirement: 'Ekrana yalnızca textContent ile yazma (innerHTML yok)', where: [
    { file: 'js/ui/dom.js', find: 'node.textContent = text', label: 'textContent' },
    { file: 'eslint.config.js', find: 'innerHTML yerine textContent', label: 'innerHTML yasağı (lint kuralı)' }] },
  { group: 'Güvenli kodlama', requirement: 'API anahtarı depoda yok (yalnızca anahtarsız API)', where: [
    { file: 'js/adapters/world-bank.js', find: 'World Bank API (keyless)', label: 'ör. Dünya Bankası' }] }
];

/**
 * @param {string} root Repository root as a file URL
 * @param {Location} location
 */
export function locate(root, { file, find, after }) {
  const lines = readFileSync(new URL(file, root), 'utf8').split('\n');
  const start = after ? lines.findIndex(line => line.includes(after)) : 0;
  if (start < 0) throw new Error(`${file}: "${after}" not found`);
  const index = lines.findIndex((line, i) => i >= start && line.includes(find));
  if (index < 0) throw new Error(`${file}: "${find}" not found${after ? ` after "${after}"` : ''}`);
  return index + 1;
}

/**
 * The Markdown table for the README, with links to the exact lines.
 * @param {string} root Repository root as a file URL
 */
export function renderRequirementsTable(root) {
  const rows = REQUIREMENTS.map(({ group, requirement, where }) => {
    const links = where.map(location => {
      const line = locate(root, location);
      const text = `${location.file}, ${line}. satır`;
      return `[${text}](${location.file}#L${line})${location.label ? ` (${location.label})` : ''}`;
    });
    return `| ${group} | ${requirement} | ${links.join('<br>')} |`;
  });
  return ['| Katman | Gereksinim | Nerede (dosya, satır) |', '|---|---|---|', ...rows].join('\n');
}

export const START_MARKER = '<!-- requirements:start (npm run readme ile üretilir) -->';
export const END_MARKER = '<!-- requirements:end -->';
