// Ortak: mobil menü ve karanlık mod (tercih localStorage'da saklanır)
const menuBtn = document.getElementById('menuBtn');
const mainNav = document.getElementById('mainNav');
menuBtn.addEventListener('click', () => {
  const open = mainNav.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', String(open));
});
if (localStorage.getItem('tema') === 'dark') document.documentElement.classList.add('dark');
document.getElementById('themeBtn').addEventListener('click', () => {
  const dark = document.documentElement.classList.toggle('dark');
  localStorage.setItem('tema', dark ? 'dark' : 'light');
});

// Gezilecek yerler: Türkçe Vikipedi'nin anahtarsız arama servisinden kısa bilgi ve fotoğraf çekilir
async function fetchPlaceInfo(name) {
  const params = new URLSearchParams({
    action: 'query', generator: 'search', gsrsearch: name, gsrlimit: '1',
    prop: 'pageimages|extracts|info', piprop: 'thumbnail', pithumbsize: '400',
    exintro: '1', explaintext: '1', exsentences: '2', inprop: 'url', format: 'json', origin: '*'
  });
  const res = await fetch(`https://tr.wikipedia.org/w/api.php?${params}`);
  if (!res.ok) throw new Error(res.status);
  const pages = (await res.json()).query?.pages;
  const page = pages ? Object.values(pages)[0] : null;
  return page ? { extract: page.extract || '', image: page.thumbnail?.source || '', url: page.fullurl || '' } : null;
}

function buildVisitSection(names) {
  const box = document.createElement('div');
  const heading = document.createElement('h3');
  heading.textContent = 'Gezilecek yerler';
  const list = document.createElement('ul');
  list.className = 'visit-list';
  box.append(heading, list);
  names.forEach(name => {
    const li = document.createElement('li');
    li.className = 'visit-card no-img';
    const body = document.createElement('div');
    const title = document.createElement('h4');
    title.textContent = name;
    const text = document.createElement('p');
    text.textContent = 'Bilgi yükleniyor…';
    body.append(title, text);
    li.appendChild(body);
    list.appendChild(li);
    fetchPlaceInfo(name).then(info => {
      if (!info || !info.extract) { text.textContent = 'Bu yer için ek bilgi bulunamadı.'; return; }
      text.textContent = info.extract;
      if (info.image) {
        const img = document.createElement('img');
        img.src = info.image; img.alt = name; img.loading = 'lazy';
        li.prepend(img);
        li.classList.remove('no-img');
      }
      if (info.url) {
        const a = document.createElement('a');
        a.href = info.url; a.target = '_blank'; a.rel = 'noopener noreferrer';
        a.textContent = "Vikipedi'de oku";
        body.appendChild(a);
      }
    }).catch(() => { text.textContent = 'Bilgi şu an yüklenemedi.'; });
  });
  return box;
}
