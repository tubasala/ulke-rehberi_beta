// Names of the values the site keeps in the visitor's browser (see SECURITY.md).

// Prefixed because every GitHub Pages site of the same user shares the tubasala.github.io origin,
// and therefore one localStorage
const PREFIX = 'dunyaRehberi.';

export const STORAGE_KEYS = Object.freeze({
  theme: `${PREFIX}theme`,
  locale: `${PREFIX}locale`,
  quizBestScore: `${PREFIX}quizBestScore`,
  contactDraft: `${PREFIX}contactDraft`
});

/** Keys used before the English rename, mapped to their replacement; migrated once on load. */
export const LEGACY_STORAGE_KEYS = Object.freeze({
  tema: STORAGE_KEYS.theme,
  dil: STORAGE_KEYS.locale,
  bayrakEnYuksek: STORAGE_KEYS.quizBestScore,
  iletisimTaslak: STORAGE_KEYS.contactDraft
});
