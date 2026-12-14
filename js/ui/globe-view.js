// Home hero: a dotted globe on a canvas. As it turns, countries facing the viewer pop up a
// speech bubble saying hello in their own language.
import { LAND } from '../content/land-mask.js';
import { GREETINGS } from '../content/greetings.js';

/** @typedef {import('../i18n/index.js').I18n} I18n */

const TILT = 0.35; // axial tilt shown, radians
const DEG = Math.PI / 180;
const FONT = '"DM Sans","Noto Sans","Segoe UI",system-ui,sans-serif';
const BUBBLE_MS = 3800;
const COOLDOWN_MS = 15000;
const MAX_ACTIVE = 3;
const SPAWN_GAP_MS = 1500;
const ROTATION_PER_SECOND = 0.24; // radians; the same speed on 60 Hz and 120 Hz screens
const MAX_FRAME_SECONDS = 0.1; // avoids a jump after the tab was in the background
const DEPTH_BUCKETS = 8; // dots are drawn in this many opacity groups, one fill each
const COLORS = { oceanLight: '#3A7233', oceanDark: '#173514', land: '250,249,246', accent: '#D97706', ink: '#1C2B1A', muted: '#566052', paper: '#FAF9F6' };

/** Land dots as [lat, lon] in radians; thinned towards the poles so they do not bunch up */
function landDots() {
  /** @type {Array<[number, number]>} */
  const dots = [];
  LAND.forEach((row, r) => {
    const lat = 89 - r * 2;
    const step = Math.max(1, Math.round(1 / Math.max(Math.cos(lat * DEG), 0.2)));
    for (let i = 0; i < row.length; i += step) {
      if (row[i] === '1') dots.push([lat * DEG, (-179 + i * 2) * DEG]);
    }
  });
  return dots;
}

/**
 * @param {HTMLCanvasElement} canvas
 * @param {I18n} i18n
 */
export function mountGlobe(canvas, i18n) {
  const context = canvas.getContext('2d');
  if (!context) return;
  const ctx = context;
  const dots = landDots();
  const sinT = Math.sin(TILT);
  const cosT = Math.cos(TILT);
  const greetings = GREETINGS.map(g => ({
    ...g,
    label: `${i18n.countryNameFromCode(g.country)} · ${i18n.languageName(g.language, g.language)}`,
    latR: g.lat * DEG, lonR: g.lon * DEG, start: -Infinity, active: false, x: 0, y: 0
  }));
  let size = 0;
  let angle = 0;
  let lastSpawn = -Infinity;

  /** @param {number} lat @param {number} lon @param {number} radius @param {number} centre */
  function project(lat, lon, radius, centre) {
    const lambda = lon + angle;
    const x = Math.cos(lat) * Math.sin(lambda);
    const y = Math.sin(lat);
    const z = Math.cos(lat) * Math.cos(lambda);
    return { x: centre + radius * x, y: centre - radius * (y * cosT - z * sinT), z: y * sinT + z * cosT };
  }

  /**
   * @param {number} x @param {number} y @param {number} w @param {number} h @param {number} r
   * @param {number} tailX @param {number} tipX @param {number} tipY @param {number} half
   */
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

  /** @param {typeof greetings[number]} g @param {number} age @param {number} k */
  function drawBubble(g, age, k) {
    const fadeIn = Math.min(age / 350, 1);
    const alpha = Math.max(0, Math.min(fadeIn, (BUBBLE_MS - age) / 600, 1));
    const pop = 1 + 2.2 * Math.pow(fadeIn - 1, 3) + 1.2 * Math.pow(fadeIn - 1, 2); // easeOutBack
    ctx.save();
    // Pulsing dot on the country
    const pulse = (age % 1300) / 1300;
    ctx.strokeStyle = COLORS.accent; ctx.lineWidth = 1.5 * k;
    ctx.globalAlpha = alpha * (1 - pulse);
    ctx.beginPath(); ctx.arc(g.x, g.y, (3 + pulse * 9) * k, 0, Math.PI * 2); ctx.stroke();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = COLORS.accent;
    ctx.beginPath(); ctx.arc(g.x, g.y, 3.2 * k, 0, Math.PI * 2); ctx.fill();
    // Bubble grows out of the dot
    ctx.translate(g.x, g.y); ctx.scale(pop, pop); ctx.translate(-g.x, -g.y);
    ctx.font = `700 ${16 * k}px ${FONT}`;
    const textWidth = ctx.measureText(g.text).width;
    ctx.font = `500 ${10 * k}px ${FONT}`;
    const labelWidth = ctx.measureText(g.label).width;
    const padX = 12 * k;
    const padY = 8 * k;
    const w = Math.max(textWidth, labelWidth) + padX * 2;
    const h = padY * 2 + 30 * k;
    const bx = Math.min(Math.max(g.x - w / 2, 4), size - w - 4);
    const by = Math.max(g.y - h - 16 * k, 4);
    const tailX = Math.min(Math.max(g.x, bx + 14 * k), bx + w - 14 * k);
    ctx.shadowColor = 'rgba(0,0,0,.35)'; ctx.shadowBlur = 8 * k;
    bubblePath(bx, by, w, h, 10 * k, tailX, g.x, g.y - 4 * k, 7 * k);
    ctx.fillStyle = COLORS.paper; ctx.fill();
    ctx.shadowColor = 'transparent';
    ctx.strokeStyle = COLORS.accent; ctx.lineWidth = 1.5 * k; ctx.stroke();
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = COLORS.ink; ctx.font = `700 ${16 * k}px ${FONT}`;
    ctx.fillText(g.text, bx + w / 2, by + padY + 9 * k);
    ctx.fillStyle = COLORS.muted; ctx.font = `500 ${10 * k}px ${FONT}`;
    ctx.fillText(g.label, bx + w / 2, by + padY + 24 * k);
    ctx.restore();
  }

  /**
   * Visible land dots, grouped by depth so each group is one path and one fill (a few fills per
   * frame instead of one per dot); nearer dots are larger and brighter.
   * @param {number} radius @param {number} centre
   */
  function drawLand(radius, centre) {
    const buckets = Array.from({ length: DEPTH_BUCKETS }, () => new Path2D());
    for (const [lat, lon] of dots) {
      const p = project(lat, lon, radius, centre);
      if (p.z <= 0) continue; // far side is hidden
      const bucket = Math.min(DEPTH_BUCKETS - 1, Math.floor(p.z * DEPTH_BUCKETS));
      const depth = (bucket + 0.5) / DEPTH_BUCKETS;
      const dotRadius = size / 230 * (0.6 + 0.7 * depth);
      buckets[bucket].moveTo(p.x + dotRadius, p.y);
      buckets[bucket].arc(p.x, p.y, dotRadius, 0, Math.PI * 2);
    }
    buckets.forEach((path, bucket) => {
      ctx.fillStyle = `rgba(${COLORS.land},${0.2 + 0.8 * (bucket + 0.5) / DEPTH_BUCKETS})`;
      ctx.fill(path);
    });
  }

  /** @param {number} now */
  function draw(now) {
    if (size <= 0) return;
    const centre = size / 2;
    const radius = centre - 4;
    ctx.clearRect(0, 0, size, size);
    const glow = ctx.createRadialGradient(centre - radius * 0.3, centre - radius * 0.3, radius * 0.1, centre, centre, radius);
    glow.addColorStop(0, COLORS.oceanLight);
    glow.addColorStop(1, COLORS.oceanDark);
    ctx.beginPath(); ctx.arc(centre, centre, radius, 0, Math.PI * 2);
    ctx.fillStyle = glow; ctx.fill();
    ctx.strokeStyle = 'rgba(250,249,246,.4)'; ctx.lineWidth = 1; ctx.stroke();
    drawLand(radius, centre);
    const k = Math.max(0.8, size / 416);
    let activeCount = greetings.filter(g => g.active).length;
    for (const g of greetings) {
      const p = project(g.latR, g.lonR, radius, centre);
      g.x = p.x; g.y = p.y;
      const canSpawn = !g.active && p.z > 0.55 && activeCount < MAX_ACTIVE && now - g.start > COOLDOWN_MS && now - lastSpawn > SPAWN_GAP_MS
        && !greetings.some(o => o.active && Math.hypot(o.x - p.x, o.y - p.y) < size * 0.3);
      if (canSpawn) { g.active = true; g.start = now; lastSpawn = now; activeCount++; }
      if (!g.active) continue;
      const age = now - g.start;
      if (age > BUBBLE_MS || p.z < 0.15) { g.active = false; activeCount--; continue; }
      drawBubble(g, age, k);
    }
  }

  function resize() {
    const dpr = window.devicePixelRatio || 1;
    size = canvas.getBoundingClientRect().width;
    canvas.width = canvas.height = Math.round(size * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    draw(performance.now());
  }

  let frame = 0;
  let lastTime = 0;
  let paused = false;
  let onScreen = true;

  /** @param {number} now */
  function loop(now) {
    const seconds = lastTime ? Math.min((now - lastTime) / 1000, MAX_FRAME_SECONDS) : 0;
    lastTime = now;
    angle += ROTATION_PER_SECOND * seconds;
    draw(now);
    frame = requestAnimationFrame(loop);
  }

  // Runs only while visible, on screen and not paused: no work for a globe nobody sees
  function update() {
    const shouldRun = !paused && onScreen && !document.hidden;
    if (shouldRun && !frame) {
      lastTime = 0;
      frame = requestAnimationFrame(loop);
    } else if (!shouldRun && frame) {
      cancelAnimationFrame(frame);
      frame = 0;
    }
  }

  new IntersectionObserver(([entry]) => { onScreen = entry.isIntersecting; update(); }).observe(canvas);
  document.addEventListener('visibilitychange', update);

  /** @param {boolean} value */
  function setPaused(value) {
    paused = value;
    update();
  }

  window.addEventListener('resize', resize);
  resize();
  return { setPaused };
}
