import { fetchJson } from './http.js';

/** @typedef {import('../ports.js').PlaceInfoService} PlaceInfoService */
/** @typedef {import('../ports.js').PhotoService} PhotoService */
/** @typedef {import('../ports.js').Photo} Photo */
/** @typedef {import('./http.js').FetchLike} FetchLike */

const SUPPORTED_WIKIS = ['tr', 'en'];
// Icons, logos and maintenance images that media-list returns alongside real photos
const NOT_A_PHOTO = /(logo|icon|commons-|wikidata|ambox|question|padlock|disambig|symbol|wikiquote|wiktionary|\.svg$)/i;
const PHOTOS_PER_ARTICLE = 2;

/**
 * Place summaries from the Wikipedia search API (keyless), in the visitor's language.
 * @param {{ fetchImpl?: FetchLike }} [options]
 * @returns {PlaceInfoService}
 */
export function createPlaceInfoService({ fetchImpl } = {}) {
  return {
    async getSummary(name, locale) {
      const wiki = SUPPORTED_WIKIS.includes(locale) ? locale : 'en';
      const params = new URLSearchParams({
        action: 'query', generator: 'search', gsrsearch: name, gsrlimit: '1',
        prop: 'pageimages|extracts|info', piprop: 'thumbnail', pithumbsize: '400',
        exintro: '1', explaintext: '1', exsentences: '2', inprop: 'url', format: 'json', origin: '*'
      });
      const pages = (await fetchJson(`https://${wiki}.wikipedia.org/w/api.php?${params}`, { fetchImpl })).query?.pages;
      const page = pages ? Object.values(pages)[0] : null;
      if (!page?.extract) return null;
      return { extract: page.extract, image: page.thumbnail?.source ?? '', url: page.fullurl ?? '' };
    }
  };
}

/**
 * Photos of English Wikipedia articles via the REST media-list endpoint (keyless). Each photo
 * links to its file page, where author and licence are stated (required by CC licences).
 * @param {{ fetchImpl?: FetchLike }} [options]
 * @returns {PhotoService}
 */
export function createPhotoService({ fetchImpl } = {}) {
  /** @param {string} article @returns {Promise<Photo[]>} */
  async function photosOf(article) {
    const { items = [] } = await fetchJson(`https://en.wikipedia.org/api/rest_v1/page/media-list/${encodeURIComponent(article)}`, { fetchImpl });
    return items
      .filter((/** @type {any} */ item) => item.type === 'image' && item.srcset?.length && !NOT_A_PHOTO.test(item.title))
      .slice(0, PHOTOS_PER_ARTICLE)
      .map((/** @type {any} */ item) => {
        const src = item.srcset[item.srcset.length - 1].src;
        return {
          src: src.startsWith('//') ? `https:${src}` : src,
          alt: item.caption?.text || item.title.replace(/^File:/, '').replace(/\.[a-z]+$/i, '').replace(/_/g, ' '),
          sourceUrl: `https://en.wikipedia.org/wiki/${encodeURIComponent(item.title)}`
        };
      });
  }

  return {
    async getPhotos(articles, limit) {
      const results = await Promise.allSettled(articles.map(photosOf));
      return results.flatMap(r => (r.status === 'fulfilled' ? r.value : [])).slice(0, limit);
    }
  };
}
