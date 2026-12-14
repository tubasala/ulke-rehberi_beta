import { el, externalLink, image } from './dom.js';

/** @typedef {import('../ports.js').PlaceInfoService} PlaceInfoService */
/** @typedef {import('../i18n/index.js').I18n} I18n */

/**
 * One place card: shows the name at once, then fills in the Wikipedia summary when it arrives.
 * @param {string} name
 * @param {{ placeInfo: PlaceInfoService, i18n: I18n }} deps
 */
function placeCard(name, { placeInfo, i18n }) {
  const { t } = i18n;
  const item = el('li', null, 'visit-card no-img');
  const body = el('div');
  const text = el('p', t('visit.loading'));
  const title = el('h4', name);
  title.lang = 'tr'; // place names in data.json are Turkish in every locale (WCAG 3.1.2)
  body.append(title, text);
  item.append(body);

  placeInfo.getSummary(name, i18n.locale)
    .then(info => {
      if (!info) { text.textContent = t('visit.none'); return; }
      text.textContent = info.extract;
      if (info.image) {
        item.prepend(image(info.image, t('visit.photoAlt', { place: name }), { lazy: true }));
        item.classList.remove('no-img');
      }
      if (info.url) body.append(externalLink(info.url, t('common.readOnWikipedia')));
    })
    .catch(() => { text.textContent = t('visit.error'); });
  return item;
}

/**
 * "Places to visit" section for a country's details dialog.
 * @param {string[]} names
 * @param {{ placeInfo: PlaceInfoService, i18n: I18n }} deps
 */
export function visitSection(names, deps) {
  const section = el('section', null, 'visit');
  const list = el('ul', null, 'visit-list');
  list.append(...names.map(name => placeCard(name, deps)));
  section.append(el('h3', deps.i18n.t('visit.title')), list);
  return section;
}
