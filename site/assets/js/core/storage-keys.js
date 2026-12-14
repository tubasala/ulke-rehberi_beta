// Names of the values the site keeps in the visitor's browser (see SECURITY.md).

export const STORAGE_KEYS = Object.freeze({
  theme: 'theme',
  locale: 'locale',
  quizBestScore: 'quizBestScore',
  contactDraft: 'contactDraft'
});

/** Keys used before the English rename, mapped to their replacement; migrated once on load. */
export const LEGACY_STORAGE_KEYS = Object.freeze({
  tema: STORAGE_KEYS.theme,
  dil: STORAGE_KEYS.locale,
  bayrakEnYuksek: STORAGE_KEYS.quizBestScore,
  iletisimTaslak: STORAGE_KEYS.contactDraft
});
