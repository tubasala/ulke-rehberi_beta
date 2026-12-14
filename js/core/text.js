// Letters that Unicode normalisation (NFD) does not split into base letter + mark
const SPECIAL_LETTERS = { ı: 'i', ø: 'o', æ: 'ae', œ: 'oe', ß: 'ss', ł: 'l', đ: 'd', ð: 'd', þ: 'th' };
const SPECIAL_PATTERN = new RegExp(`[${Object.keys(SPECIAL_LETTERS).join('')}]`, 'g');

/**
 * Folds text for search: lower case, no diacritics, Turkish ı/İ → i, typographic apostrophes
 * → ', whitespace collapsed. "  Côte d’Ivoire " and "cote d'ivoire" fold to the same string.
 * @param {string} text
 */
export function foldText(text) {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .replace(SPECIAL_PATTERN, letter => SPECIAL_LETTERS[/** @type {keyof typeof SPECIAL_LETTERS} */ (letter)])
    .replace(/[’‘`´]/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
}
