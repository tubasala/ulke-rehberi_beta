// Ana sayfa: dünya saatleri duvarı (SVG analog saatler, Intl ile saat dilimine göre canlı)
const NS = 'http://www.w3.org/2000/svg';
const CITIES = [
  { name: 'New York', tz: 'America/New_York' }, { name: 'Los Angeles', tz: 'America/Los_Angeles' },
  { name: 'Londra', tz: 'Europe/London' }, { name: 'Moskova', tz: 'Europe/Moscow' },
  { name: 'İstanbul', tz: 'Europe/Istanbul' }, { name: 'Sydney', tz: 'Australia/Sydney' },
  { name: 'Tokyo', tz: 'Asia/Tokyo' }, { name: 'Hong Kong', tz: 'Asia/Hong_Kong' }
];
const wall = document.getElementById('clockWall');

function el(tag, attrs) {
  const e = document.createElementNS(NS, tag);
  Object.entries(attrs).forEach(([k, v]) => e.setAttribute(k, v));
  return e;
}

function buildClock(city) {
  const svg = el('svg', { viewBox: '0 0 100 100', role: 'img', 'aria-label': `${city.name} saati` });
  svg.append(el('circle', { cx: 50, cy: 50, r: 46, fill: '#FAF9F6', stroke: '#D97706', 'stroke-width': 5 }));
  for (let i = 0; i < 12; i++) {
    const major = i % 3 === 0;
    svg.append(el('line', { x1: 50, y1: major ? 8 : 9, x2: 50, y2: major ? 15 : 13, stroke: '#1C2B1A', 'stroke-width': major ? 2.4 : 1.2, transform: `rotate(${i * 30} 50 50)` }));
  }
  const hour = el('line', { x1: 50, y1: 54, x2: 50, y2: 28, stroke: '#1C2B1A', 'stroke-width': 4, 'stroke-linecap': 'round' });
  const minute = el('line', { x1: 50, y1: 56, x2: 50, y2: 17, stroke: '#1C2B1A', 'stroke-width': 3, 'stroke-linecap': 'round' });
  const second = el('line', { x1: 50, y1: 60, x2: 50, y2: 12, stroke: '#D97706', 'stroke-width': 1.4, 'stroke-linecap': 'round' });
  svg.append(hour, minute, second, el('circle', { cx: 50, cy: 50, r: 3, fill: '#D97706' }));

  const box = document.createElement('div');
  box.className = 'clock';
  const label = document.createElement('span');
  label.className = 'clock-label';
  label.textContent = city.name;
  const digital = document.createElement('span');
  digital.className = 'clock-digital';
  box.append(svg, label, digital);
  wall.appendChild(box);
  const fmt = new Intl.DateTimeFormat('en-GB', { timeZone: city.tz, hourCycle: 'h23', hour: '2-digit', minute: '2-digit', second: '2-digit' });
  return { hour, minute, second, digital, fmt };
}

const clocks = CITIES.map(buildClock);

function tick() {
  const now = new Date();
  clocks.forEach(c => {
    const p = Object.fromEntries(c.fmt.formatToParts(now).map(x => [x.type, Number(x.value)]));
    c.hour.setAttribute('transform', `rotate(${(p.hour % 12) * 30 + p.minute * 0.5} 50 50)`);
    c.minute.setAttribute('transform', `rotate(${p.minute * 6 + p.second * 0.1} 50 50)`);
    c.second.setAttribute('transform', `rotate(${p.second * 6} 50 50)`);
    c.digital.textContent = c.fmt.format(now).slice(0, 5);
  });
}
tick();
setInterval(tick, 1000);
