// Home: country of the day (core/daily.js), live weather in its capital and a details dialog.
import { pickDailyCountry } from '../core/daily.js';
import { weatherCondition } from '../core/weather.js';
import { byId, el, image } from './dom.js';
import { createDialog } from './dialog.js';
import { countryFacts } from './country-facts.js';
import { visitSection } from './visit.js';

/** @typedef {import('../core/types.js').Country} Country */
/** @typedef {import('../ports.js').CountryRepository} CountryRepository */
/** @typedef {import('../ports.js').WeatherService} WeatherService */
/** @typedef {import('../ports.js').PlaceInfoService} PlaceInfoService */
/** @typedef {import('../i18n/index.js').I18n} I18n */

/**
 * @param {{ repository: CountryRepository, weather: WeatherService, placeInfo: PlaceInfoService, i18n: I18n }} deps
 */
export async function mountDaily({ repository, weather, placeInfo, i18n }) {
  const { t } = i18n;
  const statusEl = byId('dailyStatus');
  const card = byId('dailyCard');
  const weatherEl = byId('dailyWeather');
  const dialog = createDialog(byId('dailyDialog'));
  /** @type {string} */
  let weatherText = '';

  /** @param {Country} country */
  async function loadWeather(country) {
    try {
      const current = await weather.getCurrent(country.capital[0], country.cca2);
      if (!current) return;
      weatherText = t('daily.weather', {
        city: country.capital[0],
        temperature: i18n.formatNumber(Math.round(current.temperature)),
        condition: t(`weather.${weatherCondition(current.code)}`)
      });
      weatherEl.textContent = weatherText;
    } catch { /* weather is optional: the card stays useful without it */ }
  }

  /** @param {Country} country */
  function openDetails(country) {
    const name = i18n.countryName(country);
    const [first, second] = country.visit;
    byId('dailyDialogTitle').textContent = name;
    /** @type {Array<[string, string]>} */
    const extra = weatherText ? [[t('daily.weatherField'), weatherText]] : [];
    byId('dailyDialogBody').replaceChildren(
      image(country.flag, t('common.flagAlt', { country: name }), { className: 'dialog-flag' }),
      el('p', t('daily.intro', { country: name, first, second })),
      countryFacts(country, i18n, { extra }),
      visitSection(country.visit, { placeInfo, i18n }));
    dialog.open();
  }

  /** @param {Country} country */
  function showCountry(country) {
    const name = i18n.countryName(country);
    const [first, second] = country.visit;
    const flag = byId('dailyFlag');
    flag.src = country.flag;
    flag.alt = t('common.flagAlt', { country: name });
    byId('dailyName').textContent = name;
    byId('dailyPitch').textContent = t('daily.pitch', { first, second, capital: country.capital[0] });
    const cta = byId('dailyDetailsButton');
    cta.setAttribute('aria-label', t('daily.cardLabel', { country: name }));
    cta.addEventListener('click', () => openDetails(country));
    // The whole card is a convenience click target for pointer users; the button is the
    // accessible control, so the card itself needs no role or tabindex
    card.addEventListener('click', (/** @type {MouseEvent} */ event) => {
      if (!(/** @type {Element} */ (event.target).closest('button'))) openDetails(country);
    });
    card.hidden = false;
    statusEl.textContent = '';
    loadWeather(country);
  }

  try {
    const country = pickDailyCountry(await repository.getAll());
    if (!country) throw new Error('No eligible country');
    byId('dailyDate').textContent = t('daily.date', { date: i18n.formatDate(new Date()) });
    showCountry(country);
  } catch {
    statusEl.textContent = t('daily.error');
    statusEl.classList.add('err');
  }
}
