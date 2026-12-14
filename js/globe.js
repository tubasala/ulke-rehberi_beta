// Ana sayfa: canvas ile dönen noktalı dünya (js/globe-data.js içindeki kara maskesinden)
// Dünya döndükçe ülkelerin bulunduğu noktadan, o ülkenin dilinde "Selam!" yazan sohbet balonları çıkar
const canvas = document.getElementById('globe');
const ctx = canvas.getContext('2d');
const TILT = 0.35; // eksen eğimi (radyan)
const FONT = '"DM Sans","Noto Sans","Segoe UI",system-ui,sans-serif';
const GREETINGS = [
  { lat: 39, lon: 35, text: 'Selam!', country: 'Türkiye', lang: 'Türkçe' },
  { lat: 46.5, lon: 2.5, text: 'Salut !', country: 'Fransa', lang: 'Fransızca' },
  { lat: 40, lon: -3.5, text: '¡Hola!', country: 'İspanya', lang: 'İspanyolca' },
  { lat: 51, lon: 10, text: 'Hallo!', country: 'Almanya', lang: 'Almanca' },
  { lat: 42.5, lon: 12.5, text: 'Ciao!', country: 'İtalya', lang: 'İtalyanca' },
  { lat: 39, lon: 22, text: 'Γεια σου!', country: 'Yunanistan', lang: 'Yunanca' },
  { lat: 62, lon: 15, text: 'Hej!', country: 'İsveç', lang: 'İsveççe' },
  { lat: 57, lon: 60, text: 'Привет!', country: 'Rusya', lang: 'Rusça' },
  { lat: 26, lon: 30, text: 'مرحبا!', country: 'Mısır', lang: 'Arapça' },
  { lat: 32, lon: 53, text: 'سلام!', country: 'İran', lang: 'Farsça' },
  { lat: 22, lon: 79, text: 'नमस्ते!', country: 'Hindistan', lang: 'Hintçe' },
  { lat: 35, lon: 103, text: '你好！', country: 'Çin', lang: 'Çince' },
  { lat: 36, lon: 138, text: 'こんにちは！', country: 'Japonya', lang: 'Japonca' },
  { lat: 15, lon: 101, text: 'สวัสดี!', country: 'Tayland', lang: 'Tayca' },
  { lat: -2, lon: 115, text: 'Halo!', country: 'Endonezya', lang: 'Endonezce' },
  { lat: -25, lon: 134, text: "G'day!", country: 'Avustralya', lang: 'İngilizce' },
  { lat: 0.5, lon: 38, text: 'Jambo!', country: 'Kenya', lang: 'Svahili' },
  { lat: 9.5, lon: 8, text: 'Sannu!', country: 'Nijerya', lang: 'Hausa' },
  { lat: -10, lon: -52, text: 'Olá!', country: 'Brezilya', lang: 'Portekizce' },
  { lat: 39, lon: -98, text: 'Hey!', country: 'ABD', lang: 'İngilizce' }
].map(g => ({ ...g, latR: g.lat * Math.PI / 180, lonR: g.lon * Math.PI / 180, start: -1e9, active: false, x: 0, y: 0 }));
const BUBBLE_MS = 3800, COOLDOWN_MS = 15000, MAX_ACTIVE = 3, SPAWN_GAP_MS = 1500;
let lastSpawn = -1e9;

const dots = [];
LAND.forEach((row, r) => {
  const lat = 89 - r * 2;
  // Kutuplara doğru sıkışmayı önlemek için enleme göre seyrelt
  const step = Math.max(1, Math.round(1 / Math.max(Math.cos(lat * Math.PI / 180), 0.2)));
  for (let i = 0; i < row.length; i += step) {
    if (row[i] === '1') dots.push([lat * Math.PI / 180, (-179 + i * 2) * Math.PI / 180]);
  }
});

let size = 0, angle = 0;
const sinT = Math.sin(TILT), cosT = Math.cos(TILT);

function project(lat, lon, R, c) {
  const lam = lon + angle;
  const x = Math.cos(lat) * Math.sin(lam);
  const y = Math.sin(lat);
  const z = Math.cos(lat) * Math.cos(lam);
  return { x: c + R * x, y: c - R * (y * cosT - z * sinT), z: y * sinT + z * cosT };
}

function resize() {
  const dpr = window.devicePixelRatio || 1;
  size = canvas.getBoundingClientRect().width;
  canvas.width = canvas.height = Math.round(size * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  draw(performance.now());
}

function bubblePath(x, y, w, h, r, tailX, tipX, tipY, half) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y); ctx.arcTo(x + w, y, x + w, y + r, r);
  ctx.lineTo(x + w, y + h - r); ctx.arcTo(x + w, y + h, x + w - r, y + h, r);
  ctx.lineTo(tailX + half, y + h); ctx.lineTo(tipX, tipY); ctx.lineTo(tailX - half, y + h);
  ctx.lineTo(x + r, y + h); ctx.arcTo(x, y + h, x, y + h - r, r);
  ctx.lineTo(x, y + r); ctx.arcTo(x, y, x + r, y, r);
  ctx.closePath();
}

function drawBubble(g, age, k) {
  const fadeIn = Math.min(age / 350, 1);
  const alpha = Math.max(0, Math.min(fadeIn, (BUBBLE_MS - age) / 600, 1));
  const pop = 1 + 2.2 * Math.pow(fadeIn - 1, 3) + 1.2 * Math.pow(fadeIn - 1, 2); // easeOutBack
  ctx.save();
  ctx.globalAlpha = alpha;
  // Ülkenin bulunduğu nokta: sarı nokta ve yayılan halka
  const pulse = (age % 1300) / 1300;
  ctx.strokeStyle = '#D97706'; ctx.lineWidth = 1.5 * k;
  ctx.beginPath(); ctx.arc(g.x, g.y, (3 + pulse * 9) * k, 0, Math.PI * 2); ctx.globalAlpha = alpha * (1 - pulse); ctx.stroke();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = '#D97706';
  ctx.beginPath(); ctx.arc(g.x, g.y, 3.2 * k, 0, Math.PI * 2); ctx.fill();
  // Balon, noktadan büyüyerek çıkar
  ctx.translate(g.x, g.y); ctx.scale(pop, pop); ctx.translate(-g.x, -g.y);
  ctx.font = `700 ${16 * k}px ${FONT}`;
  const w1 = ctx.measureText(g.text).width;
  ctx.font = `500 ${10 * k}px ${FONT}`;
  const label = `${g.country} · ${g.lang}`;
  const w2 = ctx.measureText(label).width;
  const padX = 12 * k, padY = 8 * k;
  const w = Math.max(w1, w2) + padX * 2, h = padY * 2 + 30 * k;
  const bx = Math.min(Math.max(g.x - w / 2, 4), size - w - 4);
  const by = Math.max(g.y - h - 16 * k, 4);
  const tailX = Math.min(Math.max(g.x, bx + 14 * k), bx + w - 14 * k);
  ctx.shadowColor = 'rgba(0,0,0,.35)'; ctx.shadowBlur = 8 * k;
  bubblePath(bx, by, w, h, 10 * k, tailX, g.x, g.y - 4 * k, 7 * k);
  ctx.fillStyle = '#FAF9F6'; ctx.fill();
  ctx.shadowColor = 'transparent';
  ctx.strokeStyle = '#D97706'; ctx.lineWidth = 1.5 * k; ctx.stroke();
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillStyle = '#1C2B1A'; ctx.font = `700 ${16 * k}px ${FONT}`;
  ctx.fillText(g.text, bx + w / 2, by + padY + 9 * k);
  ctx.fillStyle = '#566052'; ctx.font = `500 ${10 * k}px ${FONT}`;
  ctx.fillText(label, bx + w / 2, by + padY + 24 * k);
  ctx.restore();
}

function draw(now) {
  const c = size / 2, R = c - 4;
  ctx.clearRect(0, 0, size, size);
  const glow = ctx.createRadialGradient(c - R * 0.3, c - R * 0.3, R * 0.1, c, c, R);
  glow.addColorStop(0, '#3A7233');
  glow.addColorStop(1, '#173514');
  ctx.beginPath(); ctx.arc(c, c, R, 0, Math.PI * 2);
  ctx.fillStyle = glow; ctx.fill();
  ctx.strokeStyle = 'rgba(250,249,246,.4)'; ctx.lineWidth = 1; ctx.stroke();
  for (const [lat, lon] of dots) {
    const p = project(lat, lon, R, c);
    if (p.z <= 0) continue; // arka yüz görünmez
    ctx.fillStyle = `rgba(250,249,246,${0.2 + 0.8 * p.z})`;
    ctx.beginPath();
    ctx.arc(p.x, p.y, size / 230 * (0.6 + 0.7 * p.z), 0, Math.PI * 2);
    ctx.fill();
  }
  // Selam balonları: ülke öne gelince çıkar, dönerken noktayı izler, sonra kaybolur
  const k = Math.max(0.8, size / 416);
  let activeCount = GREETINGS.filter(g => g.active).length;
  for (const g of GREETINGS) {
    const p = project(g.latR, g.lonR, R, c);
    g.x = p.x; g.y = p.y;
    if (!g.active && p.z > 0.55 && activeCount < MAX_ACTIVE && now - g.start > COOLDOWN_MS && now - lastSpawn > SPAWN_GAP_MS
        && !GREETINGS.some(o => o.active && Math.hypot(o.x - p.x, o.y - p.y) < size * 0.3)) {
      g.active = true; g.start = now; lastSpawn = now; activeCount++;
    }
    if (!g.active) continue;
    const age = now - g.start;
    if (age > BUBBLE_MS || p.z < 0.15) { g.active = false; activeCount--; continue; }
    drawBubble(g, age, k);
  }
}

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function loop(now) { angle += 0.004; draw(now); requestAnimationFrame(loop); }
window.addEventListener('resize', resize);
resize();
if (!reduceMotion) requestAnimationFrame(loop);
