// World clocks: SVG analogue faces driven by Intl time zones. The faces are decorative
// (aria-hidden); the city name and the digital time are real text for assistive technology.
import { el } from './dom.js';

/** @typedef {import('../i18n/index.js').I18n} I18n */

const SVG_NS = 'http://www.w3.org/2000/svg';
const TICK_MS = 1000;
const CITIES = [
  { key: 'clocks.newYork', timeZone: 'America/New_York' },
  { key: 'clocks.losAngeles', timeZone: 'America/Los_Angeles' },
  { key: 'clocks.london', timeZone: 'Europe/London' },
  { key: 'clocks.moscow', timeZone: 'Europe/Moscow' },
  { key: 'clocks.istanbul', timeZone: 'Europe/Istanbul' },
  { key: 'clocks.sydney', timeZone: 'Australia/Sydney' },
  { key: 'clocks.tokyo', timeZone: 'Asia/Tokyo' },
  { key: 'clocks.hongKong', timeZone: 'Asia/Hong_Kong' }
];

/**
 * @param {string} tag
 * @param {Record<string, string|number>} attributes
 */
function svgEl(tag, attributes) {
  const node = document.createElementNS(SVG_NS, tag);
  for (const [name, value] of Object.entries(attributes)) node.setAttribute(name, String(value));
  return node;
}

function clockFace() {
  const svg = svgEl('svg', { viewBox: '0 0 100 100', 'aria-hidden': 'true', focusable: 'false' });
  svg.append(svgEl('circle', { cx: 50, cy: 50, r: 46, class: 'clock-face' }));
  for (let hour = 0; hour < 12; hour++) {
    const major = hour % 3 === 0;
    svg.append(svgEl('line', {
      x1: 50, y1: major ? 8 : 9, x2: 50, y2: major ? 15 : 13,
      class: major ? 'clock-tick major' : 'clock-tick', transform: `rotate(${hour * 30} 50 50)`
    }));
  }
  const hands = {
    hour: svgEl('line', { x1: 50, y1: 54, x2: 50, y2: 28, class: 'clock-hand hour' }),
    minute: svgEl('line', { x1: 50, y1: 56, x2: 50, y2: 17, class: 'clock-hand minute' }),
    second: svgEl('line', { x1: 50, y1: 60, x2: 50, y2: 12, class: 'clock-hand second' })
  };
  svg.append(hands.hour, hands.minute, hands.second, svgEl('circle', { cx: 50, cy: 50, r: 3, class: 'clock-pin' }));
  return { svg, hands };
}

/**
 * @param {HTMLElement} container
 * @param {I18n} i18n
 */
export function mountClocks(container, { t, locale }) {
  const clocks = CITIES.map(city => {
    const { svg, hands } = clockFace();
    const box = el('div', null, 'clock');
    const time = el('span', null, 'clock-digital');
    box.append(svg, el('span', t(city.key), 'clock-label'), time);
    container.append(box);
    const parts = new Intl.DateTimeFormat('en-GB', { timeZone: city.timeZone, hourCycle: 'h23', hour: 'numeric', minute: 'numeric', second: 'numeric' });
    const display = new Intl.DateTimeFormat(locale, { timeZone: city.timeZone, hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });
    return { hands, time, parts, display };
  });

  function tick() {
    const now = new Date();
    for (const clock of clocks) {
      const p = Object.fromEntries(clock.parts.formatToParts(now).map(part => [part.type, Number(part.value)]));
      clock.hands.hour.setAttribute('transform', `rotate(${(p.hour % 12) * 30 + p.minute * 0.5} 50 50)`);
      clock.hands.minute.setAttribute('transform', `rotate(${p.minute * 6 + p.second * 0.1} 50 50)`);
      clock.hands.second.setAttribute('transform', `rotate(${p.second * 6} 50 50)`);
      clock.time.textContent = clock.display.format(now);
    }
  }
  tick();
  // No work while the tab is hidden; catch up at once when it becomes visible again
  setInterval(() => { if (!document.hidden) tick(); }, TICK_MS);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) tick(); });
}
