// Home: little-known-facts cards with a details dialog (photos with credits, sources) and the
// daily list of five must-see places.
import { pickDailyItems } from '../core/daily.js';
import { STORIES } from '../content/stories.js';
import { PLACES } from '../content/places.js';
import { byId, el, externalLink, image } from './dom.js';
import { createDialog } from './dialog.js';

/** @typedef {import('../content/stories.js').Story} Story */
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
  const line = el('p', null, 'news-meta');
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
export function mountNews({ photos, i18n }) {
  const { t, locale } = i18n;
  /** @type {Story|null} */
  let openStory = null;
  const dialog = createDialog(byId('newsDialog'), { onClose: () => { openStory = null; } });

  /**
   * @param {Story} story
   * @param {HTMLElement} gallery
   * @param {HTMLElement} note
   */
  async function loadPhotos(story, gallery, note) {
    const found = await photos.getPhotos(story.wiki, PHOTO_LIMIT);
    if (openStory !== story) return; // dialog closed or another story opened meanwhile
    if (!found.length) {
      note.textContent = t('news.photosError');
      note.classList.add('err');
      return;
    }
    gallery.append(...found.map(photo => {
      const figure = el('figure');
      const link = externalLink(photo.sourceUrl, '');
      link.setAttribute('aria-label', t('news.photoSourceLabel', { alt: photo.alt }));
      link.append(image(photo.src, photo.alt, { lazy: true }));
      figure.append(link);
      return figure;
    }));
    note.textContent = t('news.photosCredit');
  }

  /** @param {Story} story */
  function openDetails(story) {
    openStory = story;
    const text = story.text[locale];
    const gallery = el('div', null, 'gallery');
    const note = el('p', t('news.photosLoading'), 'status');
    note.setAttribute('role', 'status');
    const sources = el('ul', null, 'source-list');
    sources.append(...story.sources.map(([label, url]) => {
      const item = el('li');
      item.append(externalLink(url, label));
      return item;
    }));
    byId('newsDialogTitle').textContent = text.title;
    byId('newsDialogBody').replaceChildren(
      countryLine([story.country], i18n),
      ...text.details.map(paragraph => el('p', paragraph)),
      el('h3', t('news.photos')), note, gallery,
      el('h3', t('news.sources')), sources);
    dialog.open();
    loadPhotos(story, gallery, note);
  }

  byId('newsGrid').append(...STORIES.map(story => {
    const text = story.text[locale];
    const item = el('li');
    const card = el('article', null, 'news-card');
    const more = el('button', t('news.readMore'), 'btn small');
    more.type = 'button';
    more.setAttribute('aria-label', t('news.readMoreLabel', { title: text.title }));
    more.addEventListener('click', () => openDetails(story));
    card.append(countryLine([story.country], i18n), el('h3', text.title), el('p', text.summary), more);
    item.append(card);
    return item;
  }));

  const today = new Date();
  byId('placeDate').textContent = t('places.date', { date: i18n.formatDate(today) });
  byId('placeList').append(...pickDailyItems(PLACES, PLACES_PER_DAY, today).map(place => {
    const text = place.text[locale];
    const item = el('li');
    const body = el('div');
    body.append(el('h3', text.name), countryLine(place.countries, i18n), el('p', text.text));
    item.append(body);
    return item;
  }));
}
