// Ülkeler sayfası: veri çekme, filtre/arama/sıralama, favoriler, modal
const API = 'data.json'; // REST Countries verisinden hazırlanan yerel dosya (API anahtarı gerekmez)
const grid = document.getElementById('grid');
const statusEl = document.getElementById('status');
const searchEl = document.getElementById('search');
const regionEl = document.getElementById('region');
const sortEl = document.getElementById('sort');
const modal = document.getElementById('modal');
const modalBody = document.getElementById('modalBody');
let countries = [];
const fmt = n => n == null ? 'Bilinmiyor' : n.toLocaleString('tr-TR');

async function fetchCountries() {
  try {
    const res = await fetch(API);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    countries = await res.json();
    statusEl.textContent = '';
    render();
  } catch (err) {
    statusEl.textContent = 'Ülke verisi yüklenemedi. Siteyi Live Server ile aç (dosyaya çift tıklayarak değil) ve sayfayı yenile.';
    statusEl.classList.add('err');
  }
}

function getVisible() {
  const q = searchEl.value.trim().toLowerCase();
  const list = countries.filter(c =>
    c.name.common.toLowerCase().includes(q) &&
    (!regionEl.value || c.region === regionEl.value));
  const s = sortEl.value;
  if (s === 'popDesc') list.sort((a, b) => (b.population||0) - (a.population||0));
  else if (s === 'popAsc') list.sort((a, b) => (a.population||0) - (b.population||0));
  else list.sort((a, b) => a.name.common.localeCompare(b.name.common));
  return list;
}

function el(tag, text, cls) {
  const e = document.createElement(tag);
  if (text !== undefined) e.textContent = text;
  if (cls) e.className = cls;
  return e;
}

function makeCard(c) {
  const card = el('article', undefined, 'card');
  const img = el('img');
  img.src = c.flag;
  img.alt = `${c.name.common} bayrağı`;
  img.loading = 'lazy';
  const body = el('div', undefined, 'card-body');
  body.append(
    el('h3', c.name.common),
    el('p', `Başkent: ${c.capital?.[0] || '—'}`),
    el('p', `Nüfus: ${fmt(c.population)}`),
    el('p', `Dil: ${c.languages ? Object.values(c.languages).slice(0, 2).join(', ') : '—'}`));
  const actions = el('div', undefined, 'card-actions');
  const more = el('button', 'Detay', 'btn small');
  more.addEventListener('click', () => openModal(c));
  actions.append(more);
  body.appendChild(actions);
  card.append(img, body);
  return card;
}

function render() {
  const list = getVisible();
  grid.replaceChildren(...list.map(makeCard));
  statusEl.textContent = list.length ? '' : 'Sonuç bulunamadı. Aramayı veya filtreyi değiştir.';
}

function row(dl, term, value) { dl.append(el('dt', term), el('dd', value)); }

function openModal(c) {
  const byCode = Object.fromEntries(countries.map(x => [x.cca3, x.name.common]));
  const img = el('img'); img.src = c.flag; img.alt = `${c.name.common} bayrağı`;
  const h = el('h2', c.name.common); h.id = 'mTitle';
  const dl = el('dl');
  row(dl, 'Başkent', c.capital?.[0] || '—');
  row(dl, 'Kıta', c.region);
  row(dl, 'Nüfus', fmt(c.population));
  row(dl, 'Diller', c.languages ? Object.values(c.languages).join(', ') : '—');
  const cur = c.currencies ? Object.values(c.currencies).map(x => `${x.name}${x.symbol ? ' (' + x.symbol + ')' : ''}`).join(', ') : '—';
  row(dl, 'Para birimi', cur);
  dl.append(el('dt', 'Sınır komşuları'));
  const dd = el('dd'); const tags = el('div', undefined, 'tags');
  const borders = c.borders || [];
  tags.append(...(borders.length ? borders.map(b => el('span', byCode[b] || b)) : [el('span', 'Kara sınırı yok')]));
  dd.appendChild(tags); dl.appendChild(dd);
  modalBody.replaceChildren(img, h, dl);
  if (c.visit?.length) modalBody.appendChild(buildVisitSection(c.visit));
  modal.hidden = false;
  document.getElementById('modalClose').focus();
}
function closeModal() { modal.hidden = true; }

document.getElementById('modalClose').addEventListener('click', closeModal);
modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
searchEl.addEventListener('input', render);
regionEl.addEventListener('change', render);
sortEl.addEventListener('change', render);
fetchCountries();
