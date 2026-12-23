// Home: little-known-facts cards with a details dialog (photos with credits, sources) and the
// daily list of five must-see places
// with their Wikipedia photos.
import { pickDailyItems } from '../core/daily.js';
import { FACTS } from '../content/facts.js';
import { PLACES } from '../content/places.js';
import { byId, el, externalLink, image } from './dom.js';
import { createDialog } from './dialog.js';

/** @typedef {import('../content/facts.js').Fact} Fact */
/** @typedef {import('../ports.js').PhotoService} PhotoService */
/** @typedef {import('../i18n/index.js').I18n} I18n */

const PHOTO_LIMIT = 4;
const PLACES_PER_DAY = 5;

/**
 * Small flag and country name line.
 * @param {string[]} countryCodes
 * @param {I18n} i18n
 */
function countryLine(countryCodes, i18n) {
  const line = el('p', null, 'country-line');
  for (const code of countryCodes) {
    const flagAlt = i18n.t('common.flagAlt', { country: i18n.countryNameFromCode(code) });
    line.append(image(`https://flagcdn.com/w40/${code.toLowerCase()}.png`, flagAlt, { lazy: true }));
  }
  line.append(el('span', countryCodes.map(code => i18n.countryNameFromCode(code)).join(', ')));
  return line;
}

/**
 * @param {{ photos: PhotoService, i18n: I18n }} deps
 */
export function mountFacts({ photos, i18n }) {
  const { t, locale } = i18n;
  /** @type {Fact|null} */
  let openFact = null;
  const dialog = createDialog(byId('factDialog'), { onClose: () => { openFact = null; } });

  /**
   * @param {Fact} fact
   * @param {HTMLElement} gallery
   * @param {HTMLElement} note
   */
  async function loadPhotos(fact, gallery, note) {
    const found = await photos.getPhotos(fact.wiki, PHOTO_LIMIT);
    if (openFact !== fact) return; // dialog closed or another fact opened meanwhile
    if (!found.length) {
      note.textContent = t('facts.photosError');
      note.classList.add('err');
      return;
    }
    gallery.append(...found.map(photo => {
      const figure = el('figure');
      const link = externalLink(photo.sourceUrl, '');
      link.setAttribute('aria-label', t('facts.photoSourceLabel', { alt: photo.alt }));
      // Wikipedia captions are English (WCAG 3.1.2: language of parts)
      link.append(image(photo.src, photo.alt, { lazy: true, lang: 'en' }));
      figure.append(link);
      return figure;
    }));
    note.textContent = t('facts.photosCredit');
  }

  /** @param {Fact} fact */
  function openDetails(fact) {
    openFact = fact;
    const text = fact.text[locale];
    const gallery = el('div', null, 'gallery');
    const note = el('p', t('facts.photosLoading'), 'status');
    note.setAttribute('role', 'status');
    const sources = el('ul', null, 'source-list');
    sources.append(...fact.sources.map(([label, url]) => {
      const item = el('li');
      item.append(externalLink(url, label));
      return item;
    }));
    byId('factDialogTitle').textContent = text.title;
    byId('factDialogBody').replaceChildren(
      countryLine([fact.country], i18n),
      ...text.details.map(paragraph => el('p', paragraph)),
      el('h3', t('facts.photos')), note, gallery,
      el('h3', t('facts.sources')), sources);
    dialog.open();
    loadPhotos(fact, gallery, note);
  }

  byId('factList').append(...FACTS.map(fact => {
    const text = fact.text[locale];
    const item = el('li');
    const card = el('article', null, 'fact-card');
    const more = el('button', t('facts.readMore'), 'btn small');
    more.type = 'button';
    more.setAttribute('aria-label', t('facts.readMoreLabel', { title: text.title }));
    more.addEventListener('click', () => openDetails(fact));
    card.append(countryLine([fact.country], i18n), el('h3', text.title), el('p', text.summary), more);
    item.append(card);
    return item;
  }));

  const today = new Date();
  byId('placeDate').textContent = t('places.date', { date: i18n.formatDate(today) });
  byId('placeList').append(...pickDailyItems(PLACES, PLACES_PER_DAY, today).map(place => {
    const text = place.text[locale];
    const item = el('li');
    const body = el('div', null, 'place-body');
    const media = el('div', null, 'place-media');
    body.append(el('h3', text.name), countryLine(place.countries, i18n), el('p', text.text));
    item.append(body, media);
    // The photo is an extra: without one the text stands on its own. The article's photo list
    // is used because its lead image is sometimes a map.
    photos.getPhotos([place.text.en.name.replace(/ /g, '_')], 1).then(([photo]) => {
      if (!photo) return;
      const alt = t('visit.photoAlt', { place: text.name });
      const link = externalLink(photo.sourceUrl, '', 'place-photo');
      link.setAttribute('aria-label', t('facts.photoSourceLabel', { alt }));
      link.append(image(photo.src, alt, { lazy: true }));
      media.append(link);
    });
    return item;
  }));
}
