// Ana sayfa: Günün ülkesi (tarihe göre her gün değişen rastgele ülke), animasyonlu bayrak, hava durumu ve detay penceresi
const dcStatus = document.getElementById('dStatus');
const dcCard = document.getElementById('dCard');
const dcModal = document.getElementById('dailyModal');
const dcModalBody = document.getElementById('dailyModalBody');
const DC_WMO = {0:'açık',1:'çoğunlukla açık',2:'parçalı bulutlu',3:'kapalı',45:'sisli',48:'sisli',51:'hafif çisenti',53:'çisenti',55:'yoğun çisenti',61:'hafif yağmurlu',63:'yağmurlu',65:'şiddetli yağmurlu',71:'hafif karlı',73:'karlı',75:'yoğun karlı',80:'sağanak yağışlı',95:'fırtınalı'};
const DC_REGIONS = { Africa: 'Afrika', Americas: 'Amerika', Asia: 'Asya', Europe: 'Avrupa', Oceania: 'Okyanusya', Antarctic: 'Antarktika' };
let dcCountry = null;
let dcWeatherText = '';

function dcRandom(seed) {
  return () => {
    seed = (seed + 0x6D2B79F5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

async function dcInit() {
  try {
    const res = await fetch('data.json');
    if (!res.ok) throw new Error(res.status);
    const list = (await res.json()).filter(c => c.independent && c.capital.length && c.visit?.length)
      .sort((a, b) => a.cca3.localeCompare(b.cca3));
    const now = new Date();
    const key = now.getFullYear() * 10000 + (now.getMonth() + 1) * 100 + now.getDate();
    dcCountry = list[Math.floor(dcRandom(key)() * list.length)];
    document.getElementById('dDate').textContent =
      `${now.toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' })} · Her gün yeni bir ülke seçilir.`;
    showCountry(dcCountry);
  } catch (err) {
    dcStatus.textContent = 'Günün ülkesi yüklenemedi. Siteyi Live Server ile açtığından emin ol.';
    dcStatus.classList.add('err');
  }
}

function showCountry(c) {
  const [p1, p2] = c.visit;
  const flag = document.getElementById('dFlag');
  flag.src = c.flag;
  flag.alt = `${c.name.common} bayrağı`;
  document.getElementById('dName').textContent = c.name.common;
  document.getElementById('dPitch').textContent = `Bavulunu hazırla: ${p1} ve ${p2} seni bekliyor. Başkent ${c.capital[0]} ise keşfedilmeyi bekliyor.`;
  dcCard.setAttribute('aria-label', `${c.name.common}: detayları ve gezilecek yerleri gör`);
  dcCard.hidden = false;
  dcStatus.textContent = '';
  loadWeather(c);
}

// Başkentin koordinatı Open-Meteo geocoding ile, hava durumu Open-Meteo forecast ile bulunur (anahtarsız)
async function loadWeather(c) {
  const out = document.getElementById('dWeather');
  try {
    const geo = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(c.capital[0])}&country_code=${c.cca2}&count=1`);
    if (!geo.ok) throw new Error(geo.status);
    const place = (await geo.json()).results?.[0];
    if (!place) throw new Error('Konum bulunamadı');
    const res = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${place.latitude}&longitude=${place.longitude}&current=temperature_2m,weather_code`);
    if (!res.ok) throw new Error(res.status);
    const cur = (await res.json()).current;
    dcWeatherText = `Şu an ${c.capital[0]}'da hava ${Math.round(cur.temperature_2m)} °C, ${DC_WMO[cur.weather_code] || 'değişken'}.`;
  } catch (err) {
    dcWeatherText = '';
  }
  out.textContent = dcWeatherText;
}

function dcRow(dl, term, value) {
  const dt = document.createElement('dt'); dt.textContent = term;
  const dd = document.createElement('dd'); dd.textContent = value;
  dl.append(dt, dd);
}

function openDaily() {
  const c = dcCountry;
  if (!c) return;
  const img = document.createElement('img');
  img.src = c.flag; img.alt = `${c.name.common} bayrağı`;
  const h = document.createElement('h2');
  h.id = 'dmTitle'; h.textContent = c.name.common;
  const intro = document.createElement('p');
  intro.textContent = `Bugünün ülkesi ${c.name.common}! ${c.visit[0]} ve ${c.visit[1]} gibi yerlerle seni ağırlamaya hazır.`;
  const dl = document.createElement('dl');
  dcRow(dl, 'Başkent', c.capital[0]);
  if (dcWeatherText) dcRow(dl, 'Başkentte hava', dcWeatherText.replace(/^Şu an /, ''));
  dcRow(dl, 'Kıta', DC_REGIONS[c.region] || c.region);
  dcRow(dl, 'Nüfus', c.population == null ? 'Bilinmiyor' : c.population.toLocaleString('tr-TR'));
  dcRow(dl, 'Diller', Object.values(c.languages).join(', ') || '—');
  dcRow(dl, 'Para birimi', Object.values(c.currencies).map(x => x.name).join(', ') || '—');
  dcModalBody.replaceChildren(img, h, intro, dl, buildVisitSection(c.visit));
  dcModal.hidden = false;
  document.getElementById('dailyModalClose').focus();
}

function closeDaily() { dcModal.hidden = true; }
dcCard.addEventListener('click', openDaily);
dcCard.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openDaily(); } });
document.getElementById('dailyModalClose').addEventListener('click', closeDaily);
dcModal.addEventListener('click', e => { if (e.target === dcModal) closeDaily(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeDaily(); });
dcInit();
