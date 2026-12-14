// Ülke karşılaştırma: iki ülke seçilir, özellikler tabloda yan yana gösterilir
// Yaşam süresi ve genç nüfus oranı Dünya Bankası API'sinden (anahtarsız), saatler Intl ile hesaplanır
const $ = id => document.getElementById(id);
const selA = $('selA'), selB = $('selB'), statusEl = $('status');
const WB = 'https://api.worldbank.org/v2/country';
let countries = [];
const stats = {}; // cca3 -> { life, youth } | { error: true } | { loading: true }
const fmt = n => n == null ? 'Bilinmiyor' : n.toLocaleString('tr-TR');
const num = (v, d = 1) => v.toLocaleString('tr-TR', { maximumFractionDigits: d });

function statText(c, key, format) {
  const s = stats[c.cca3];
  if (!s || s.loading) return 'Yükleniyor…';
  if (s.error) return 'Alınamadı';
  return s[key] ? format(s[key]) : 'Veri yok';
}
const statNum = (c, key) => stats[c.cca3]?.[key]?.value ?? null;

const rows = [
  { label: 'Bayrak', value: c => { const i = document.createElement('img'); i.src = c.flag; i.alt = `${c.name.common} bayrağı`; return i; } },
  { label: 'Başkent', value: c => c.capital[0] || '—' },
  { label: 'Kıta', value: c => c.region },
  { label: 'Nüfus', value: c => fmt(c.population), compare: c => c.population || 0 },
  { label: 'Genç nüfus oranı (0-14 yaş)', value: c => statText(c, 'youth', s => `%${num(s.value)} (${s.year})`), compare: c => statNum(c, 'youth') },
  { label: 'Ortalama yaşam süresi', value: c => statText(c, 'life', s => `${num(s.value)} yıl (${s.year})`), compare: c => statNum(c, 'life') },
  { label: 'Şu an yerel saat', value: c => {
      if (!c.timezone) return '—';
      const s = document.createElement('span');
      s.dataset.tz = c.timezone;
      s.textContent = timeIn(c.timezone);
      return s;
    } },
  { label: 'Diller', value: c => Object.values(c.languages).join(', ') || '—' },
  { label: 'Para birimi', value: c => Object.values(c.currencies).map(x => x.name).join(', ') || '—' },
  { label: 'Kara komşusu sayısı', value: c => String(c.borders.length), compare: c => c.borders.length }
];

function timeIn(tz) {
  const t = new Intl.DateTimeFormat('tr-TR', { timeZone: tz, hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23' }).format(new Date());
  return `${t} (${tz.replace(/_/g, ' ')})`;
}

async function fetchIndicator(codes, indicator) {
  const res = await fetch(`${WB}/${codes.join(';')}/indicator/${indicator}?format=json&mrnev=1&per_page=100`);
  if (!res.ok) throw new Error(res.status);
  return (await res.json())[1] || [];
}

// Henüz çekilmemiş ülkelerin istatistiklerini yükler; yeni veri geldiyse true döner
async function loadStats(list) {
  const codes = [...new Set(list.map(c => c.cca3))].filter(code => !stats[code]);
  if (!codes.length) return false;
  codes.forEach(code => { stats[code] = { loading: true }; });
  try {
    const [life, youth] = await Promise.all([
      fetchIndicator(codes, 'SP.DYN.LE00.IN'), fetchIndicator(codes, 'SP.POP.0014.TO.ZS')]);
    codes.forEach(code => {
      const pick = arr => { const r = arr.find(x => x.countryiso3code === code && x.value != null); return r ? { value: r.value, year: r.date } : null; };
      stats[code] = { life: pick(life), youth: pick(youth) };
    });
  } catch (err) {
    codes.forEach(code => { stats[code] = { error: true }; });
  }
  return true;
}

async function init() {
  try {
    const res = await fetch('data.json');
    if (!res.ok) throw new Error(res.status);
    countries = (await res.json()).sort((a, b) => a.name.common.localeCompare(b.name.common));
    [selA, selB].forEach(sel => countries.forEach(c => {
      const o = document.createElement('option');
      o.value = c.cca3; o.textContent = c.name.common;
      sel.appendChild(o);
    }));
    selA.value = 'TUR'; selB.value = 'JPN';
    statusEl.textContent = '';
    render();
  } catch (err) {
    statusEl.textContent = 'Ülke verisi yüklenemedi. Siteyi Live Server ile aç.';
    statusEl.classList.add('err');
  }
}

function render() {
  const a = countries.find(c => c.cca3 === selA.value);
  const b = countries.find(c => c.cca3 === selB.value);
  $('hA').textContent = a.name.common;
  $('hB').textContent = b.name.common;
  $('cmpBody').replaceChildren(...rows.map(row => {
    const tr = document.createElement('tr');
    const th = document.createElement('th');
    th.scope = 'row'; th.textContent = row.label;
    tr.appendChild(th);
    [a, b].forEach((c, i) => {
      const td = document.createElement('td');
      const v = row.value(c);
      if (v instanceof Node) td.appendChild(v); else td.textContent = v;
      if (row.compare) {
        const x = row.compare(c), y = row.compare(i === 0 ? b : a);
        if (x != null && y != null && x > y) td.classList.add('win');
      }
      tr.appendChild(td);
    });
    return tr;
  }));
  $('cmp').hidden = false;
  loadStats([a, b]).then(changed => {
    if (changed && selA.value === a.cca3 && selB.value === b.cca3) render();
  });
}

// Saatler her saniye güncellenir
setInterval(() => {
  document.querySelectorAll('[data-tz]').forEach(s => { s.textContent = timeIn(s.dataset.tz); });
}, 1000);

selA.addEventListener('change', render);
selB.addEventListener('change', render);
init();
