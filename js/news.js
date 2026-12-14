// Ana sayfa: "az bilinenler" haber kartları (tıklayınca ayrıntı + Vikipedi fotoğrafları) ve "5 yer" listesi
const stories = [
  { cc: 'va', country: 'Vatikan', title: 'Roma\'nın içindeki ülke',
    text: 'Yaklaşık 0,44 km² yüzölçümüyle dünyanın en küçük bağımsız devleti.',
    details: [
      'Vatikan, tamamen İtalya\'nın başkenti Roma\'nın içinde yer alan bir şehir devleti. Sınırının uzunluğu yalnızca 3,2 km; alanı yaklaşık 61 futbol sahasına denk geliyor.',
      'Bağımsızlığı, Papalık ile İtalya arasında 11 Şubat 1929\'da imzalanan Lateran Antlaşması ile tanındı. Egemenlik, Katolik Kilisesi\'nin başı olarak seçilen papa tarafından kullanılıyor.',
      'Roma ve Castel Gandolfo\'daki bazı binalar da Vatikan dışında olmalarına rağmen büyükelçilikler gibi ülke dışı hukuk statüsüne sahip. Nüfusu ise bin kişinin altında.'],
    sources: [
      ['Vatican News', 'https://vaticannews.va/en/vatican-city/news/2020-02/vatican-city-lateran-treaty-holy-see-pope.html'],
      ['Britannica', 'https://www.britannica.com/place/Vatican-City'],
      ['Guinness World Records', 'https://www.guinnessworldrecords.com/world-records/smallest-country']],
    wiki: ['Vatican_City', 'St._Peter\'s_Basilica'] },
  { cc: 'np', country: 'Nepal', title: 'Dörtgen olmayan tek ulusal bayrak',
    text: 'İç içe geçmiş iki üçgen flamadan oluşan bayrak, dünyada dikdörtgen ya da kare olmayan tek ulusal bayrak.',
    details: [
      'Bayrak, iki ayrı flamanın üst üste konmasıyla oluşan çift flama biçimindedir. Kırmızı, ulusal çiçek olan ormangülünü ve cesareti; mavi kenarlık barış ve uyumu simgeler. Üstteki üçgende ay, alttakinde 12 ışınlı bir güneş bulunur.',
      'Bugünkü biçimi 16 Aralık 1962\'de kabul edildi. Kralın isteğiyle bir matematikçi bayrağın ölçülerini belirledi ve bu kurallar anayasaya girdi. Üçgenlerin kökeni ise tarihçiler arasında bile tam net değil: kimine göre Himalayaları, kimine göre Hinduizm ve Budizm\'i simgeliyor.',
      'Dikdörtgen bayrak biçimi Avrupa\'dan yayıldı; Nepal yüzyıllardır kullandığı flama biçimini korudu. Olimpiyatlarda bayraklar standart oranda gösterilince Nepal\'inki farklı durur, ama Uluslararası Olimpiyat Komitesi bayrağın kendi biçiminde kalmasına izin verdi.'],
    sources: [
      ['CIA World Factbook', 'https://www.cia.gov/the-world-factbook/about/archives/2023/countries/nepal/flag'],
      ['Britannica', 'https://britannica.com/topic/flag-of-Nepal'],
      ['CNN Travel', 'https://edition.cnn.com/travel/nepal-flag-shape-explainer-history-intl-hnk']],
    wiki: ['Flag_of_Nepal', 'Nepal'] },
  { cc: 'bo', country: 'Bolivya', title: 'Bir ülke, iki başkent',
    text: 'Anayasal başkent Sucre, hükümetin çalıştığı şehir ise La Paz.',
    details: [
      'Bolivya 1825\'te bağımsız olunca başkent Sucre oldu ve Yüksek Mahkeme bugün de orada bulunuyor. 1898-1899 Federal Savaşı\'ndan sonra yürütme ve yasama organları La Paz\'a taşındı; ama anayasa değişmediği için resmî başkent Sucre olarak kaldı.',
      'La Paz bugün cumhurbaşkanlığı sarayına, parlamentoya ve yabancı büyükelçiliklere ev sahipliği yapıyor. Deniz seviyesinden yaklaşık 3.640 metre yükseklikte olduğu için dünyanın en yüksek hükümet merkezi olarak anılıyor.',
      'Sucre ise 1991\'den beri UNESCO Dünya Mirası listesinde yer alan, sömürge dönemi yapılarıyla ünlü "Beyaz Şehir". Bağımsızlık bildirgesinin imzalandığı Özgürlük Evi de burada.'],
    sources: [
      ['Britannica: Bolivia', 'https://www.britannica.com/place/Bolivia'],
      ['Adventure Life', 'https://www.adventure-life.com/south-america/bolivia/articles/capital-of-bolivia-is-it-sucre-or-la-paz'],
      ['Vikipedi (en): Sucre', 'https://en.wikipedia.org/wiki/Sucre']],
    wiki: ['Sucre', 'La_Paz'] },
  { cc: 'mv', country: 'Maldivler', title: 'Dünyanın en alçak ülkesi',
    text: 'Ortalama yüksekliği yaklaşık 1,5 metre; topraklarının büyük kısmı deniz seviyesinden bir metre bile yüksek değil.',
    details: [
      'Maldivler, Hint Okyanusu\'nda yaklaşık 298 km² kara alanıyla Asya\'nın en küçük ülkesi. Hiç tepesi yok; en yüksek noktası birkaç metreyi geçmiyor ve topraklarının %80\'inden fazlası deniz seviyesinden bir metreden alçak.',
      'Bu yüzden deniz seviyesinin yükselmesi ülkenin en büyük tehdidi. Bilim insanları 21. yüzyılda deniz seviyesinin yarım metre ile bir metre arasında yükselebileceğini tahmin ediyor. 2009\'da cumhurbaşkanı ve bakanlar kurulu dikkat çekmek için su altında bir toplantı yaptı.',
      'Bazı araştırmacılar adaların ve mercan resiflerinin kısmen kendiliğinden yükselerek uyum sağlayabileceğini düşünüyor, ancak bu kesin değil; ısınan sular mercanları da tehdit ediyor.'],
    sources: [
      ['EBSCO Research Starters', 'https://www.ebsco.com/research-starters/environmental-sciences/maldives-ecosystems'],
      ['ESA', 'https://esa.int/ESA_Multimedia/Images/2020/07/Ari_Atoll_Maldives'],
      ['Vikipedi (en): Geography of the Maldives', 'https://en.wikipedia.org/wiki/Geography_of_the_Maldives']],
    wiki: ['Maldives'] },
  { cc: 'bt', country: 'Butan', title: 'Zenginliği mutlulukla ölçen ülke',
    text: 'Butan, ilerlemeyi yalnızca gelirle değil "Gayri Safi Ulusal Mutluluk" ile de değerlendiriyor.',
    details: [
      'Kavram 1972\'de, tahta yeni çıkan dördüncü kral Jigme Singye Wangchuck tarafından ortaya atıldı. Kral, mutluluğun gayri safi yurtiçi hasıladan daha önemli olduğunu söyledi.',
      'Mutluluk dört sütuna dayanır: sürdürülebilir ve adil sosyo-ekonomik kalkınma, çevrenin korunması, kültürün korunması ve geliştirilmesi, iyi yönetişim. Bu sütunlar dokuz alana ayrılır ve hükümet bu alanlara dayanan bir mutluluk endeksi kullanır.',
      'Aynı kral 2001\'de anayasa hazırlama sürecini başlattı, 2006\'da tahtı oğlu Jigme Khesar Namgyel Wangchuck\'a bıraktı. Kavramın pratikte ölçülmesi ise tartışmalı ve kolay değil.'],
    sources: [
      ['World Economic Forum', 'https://www.weforum.org/stories/economic-growth/4-lessons-from-bhutan-on-the-pursuit-of-happiness-above-gdp/'],
      ['IMF çalışma belgesi', 'https://www.imf.org/~/media/Files/Publications/WP/2019/wp1915.ashx'],
      ['Druk Asia', 'https://www.drukasia.com/blog/bhutan-fourth-king/']],
    wiki: ['Bhutan', 'Paro_Taktsang'] }
];
const places = [
  { cc: 'pe', country: 'Peru', name: 'Machu Picchu', text: 'İnka İmparatorluğu döneminde Andlar\'ın yüksek bir sırtında kurulmuş taş şehir.' },
  { cc: 'jo', country: 'Ürdün', name: 'Petra', text: 'Nebatilerin kayalara oyduğu antik şehir; en ünlü yapısı Hazine (El-Hazne).' },
  { cc: 'kh', country: 'Kamboçya', name: 'Angkor Wat', text: '12. yüzyılda inşa edilen, dünyanın en büyük dinî yapılarından biri.' },
  { cc: 'tr', country: 'Türkiye', name: 'Kapadokya', text: 'Peribacaları, vadileri ve yeraltı şehirleriyle tanınan bölge.' },
  { cc: 'vn', country: 'Vietnam', name: 'Ha Long Körfezi', text: 'Denizden yükselen binlerce kireçtaşı adasıyla UNESCO Dünya Mirası alanı.' },
  { cc: 'au', country: 'Avustralya', name: 'Büyük Set Resifi', text: 'Yaklaşık 2.300 km boyunca uzanan, dünyanın en büyük mercan resif sistemi.' },
  { cc: 'jp', country: 'Japonya', name: 'Fuji Dağı', text: '3.776 metreyle Japonya\'nın en yüksek dağı; simetrik konisiyle ülkenin simgesi.' },
  { cc: 'gr', country: 'Yunanistan', name: 'Santorini', text: 'Volkanik bir kalderanın kıyısına kurulmuş, beyaz evleriyle ünlü ada.' },
  { cc: 'cl', country: 'Şili', name: 'Torres del Paine', text: 'Granit kuleleri, buzulları ve gölleriyle Patagonya\'nın en ünlü milli parkı.' },
  { cc: 'us', country: 'ABD', name: 'Büyük Kanyon', text: 'Colorado Nehri\'nin milyonlarca yılda oyduğu, yaklaşık 446 km uzunluğunda kanyon.' },
  { cc: 'in', country: 'Hindistan', name: 'Taç Mahal', text: 'Ağra\'da, Babür İmparatoru Şah Cihan\'ın eşi için yaptırdığı beyaz mermer türbe.' },
  { cc: 'cn', country: 'Çin', name: 'Çin Seddi', text: 'Yüzyıllar boyunca farklı hanedanlarca inşa edilen, binlerce kilometrelik savunma yapıları.' },
  { cc: 'it', country: 'İtalya', name: 'Kolezyum', text: 'Roma döneminden kalan, gladyatör gösterilerine ev sahipliği yapmış dev amfi tiyatro.' },
  { cc: 'tr', country: 'Türkiye', name: 'Pamukkale', text: 'Sıcak suların oluşturduğu beyaz travertenler ve antik Hierapolis kenti.' },
  { cc: 'zm', country: 'Zambiya ve Zimbabve', name: 'Victoria Şelalesi', text: 'Zambezi Nehri üzerindeki, yerel adı "gürleyen duman" olan dev şelale.' },
  { cc: 'tz', country: 'Tanzanya', name: 'Serengeti', text: 'Yıllık büyük gnu göçüyle ünlü geniş savan ekosistemi.' },
  { cc: 'mx', country: 'Meksika', name: 'Chichén Itzá', text: 'Maya uygarlığının El Castillo piramidiyle tanınan antik şehri.' },
  { cc: 'no', country: 'Norveç', name: 'Geirangerfjord', text: 'Dik kayalıklar arasına uzanan derin deniz kolu; UNESCO Dünya Mirası alanı.' },
  { cc: 'bo', country: 'Bolivya', name: 'Salar de Uyuni', text: 'Dünyanın en büyük tuz düzlüğü; yağmurdan sonra gökyüzünü yansıtan ayna etkisiyle ünlü.' },
  { cc: 'tr', country: 'Türkiye', name: 'Ayasofya', text: 'İstanbul\'da 6. yüzyılda yapılan, devasa kubbesiyle mimarlık tarihinin başyapıtlarından.' }
];
// Her gün (tarihe göre) aynı kalan, ertesi gün değişen 5 yer seçilir
const today = new Date();
const dayKey = today.getFullYear() * 10000 + (today.getMonth() + 1) * 100 + today.getDate();
function seededRandom(seed) {
  return () => {
    seed = (seed + 0x6D2B79F5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const rand = seededRandom(dayKey);
const shuffled = [...places];
for (let i = shuffled.length - 1; i > 0; i--) {
  const j = Math.floor(rand() * (i + 1));
  [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
}
const dailyPlaces = shuffled.slice(0, 5);

function make(tag, text, cls) {
  const e = document.createElement(tag);
  e.textContent = text;
  if (cls) e.className = cls;
  return e;
}

function meta(item) {
  const m = document.createElement('div');
  m.className = 'news-meta';
  const img = document.createElement('img');
  img.src = `https://flagcdn.com/w40/${item.cc}.png`;
  img.alt = `${item.country} bayrağı`;
  m.append(img, make('span', item.country));
  return m;
}

const modal = document.getElementById('newsModal');
const modalBody = document.getElementById('newsModalBody');
let openStory = null;
const SKIP = /(logo|icon|commons-|wikidata|ambox|question|edit|padlock|disambig|symbol|wikiquote|wiktionary)/i;

function openModal(story) {
  openStory = story;
  const title = make('h2', story.title);
  title.id = 'nmTitle';
  const gallery = document.createElement('div');
  gallery.className = 'gallery';
  const photoNote = make('p', 'Fotoğraflar yükleniyor…', 'status');
  photoNote.setAttribute('role', 'status');
  const sources = document.createElement('ul');
  sources.className = 'source-list';
  story.sources.forEach(([label, url]) => {
    const li = document.createElement('li');
    const a = make('a', label);
    a.href = url; a.target = '_blank'; a.rel = 'noopener noreferrer';
    li.appendChild(a);
    sources.appendChild(li);
  });
  modalBody.replaceChildren(meta(story), title, ...story.details.map(d => make('p', d)),
    make('h3', 'Fotoğraflar'), photoNote, gallery,
    make('h3', 'Kaynaklar'), sources);
  modal.hidden = false;
  document.getElementById('newsModalClose').focus();
  loadPhotos(story, gallery, photoNote);
}

// Fotoğraflar Vikipedi'nin anahtarsız REST servisinden (media-list) çekilir
async function loadPhotos(story, gallery, note) {
  const results = await Promise.allSettled(story.wiki.map(async t => {
    const res = await fetch(`https://en.wikipedia.org/api/rest_v1/page/media-list/${encodeURIComponent(t)}`);
    if (!res.ok) throw new Error(res.status);
    return (await res.json()).items || [];
  }));
  if (openStory !== story) return; // pencere kapandı ya da başka haber açıldı
  const photos = [];
  results.forEach(r => {
    if (r.status !== 'fulfilled') return;
    photos.push(...r.value.filter(it => it.type === 'image' && it.srcset?.length && !SKIP.test(it.title)).slice(0, 2));
  });
  if (!photos.length) { note.textContent = 'Fotoğraflar şu an yüklenemedi.'; note.classList.add('err'); return; }
  photos.slice(0, 4).forEach(it => {
    const src = it.srcset[it.srcset.length - 1].src;
    const img = document.createElement('img');
    img.src = src.startsWith('//') ? 'https:' + src : src;
    img.alt = it.caption?.text || it.title.replace(/^File:/, '').replace(/_/g, ' ');
    img.loading = 'lazy';
    gallery.appendChild(img);
  });
  note.textContent = 'Görseller: Vikipedi / Wikimedia Commons';
}

function closeModal() { modal.hidden = true; openStory = null; }
document.getElementById('newsModalClose').addEventListener('click', closeModal);
modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

const newsGrid = document.getElementById('newsGrid');
stories.forEach(s => {
  const card = document.createElement('article');
  card.className = 'news-card';
  const more = make('button', 'Devamını oku', 'btn small');
  more.setAttribute('aria-label', `${s.title} haberinin devamını oku`);
  more.addEventListener('click', () => openModal(s));
  card.append(meta(s), make('h3', s.title), make('p', s.text), more);
  newsGrid.appendChild(card);
});

const placeList = document.getElementById('placeList');
document.getElementById('placeDate').textContent = `${today.toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' })} seçkisi. Liste her gün yenilenir.`;
dailyPlaces.forEach(p => {
  const li = document.createElement('li');
  const body = document.createElement('div');
  body.append(make('h3', p.name), meta(p), make('p', p.text));
  li.appendChild(body);
  placeList.appendChild(li);
});
