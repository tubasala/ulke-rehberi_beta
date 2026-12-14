/**
 * Which side of a comparison holds the higher value: 0 (left), 1 (right) or null when equal or
 * when either value is missing.
 * @param {number|null|undefined} left
 * @param {number|null|undefined} right
 * @returns {0|1|null}
 */
export function higherSide(left, right) {
  if (left == null || right == null || left === right) return null;
  return left > right ? 0 : 1;
}
