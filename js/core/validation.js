/** @typedef {'name'|'email'|'message'} ContactField */
/** @typedef {Record<ContactField, string|null>} ContactErrors i18n key per field, or null if valid */

/** @type {ContactField[]} */
export const CONTACT_FIELDS = ['name', 'email', 'message'];
const MIN_NAME_LENGTH = 2;
const MIN_MESSAGE_LENGTH = 10;
// Pragmatic check (local@domain.tld); the browser's type="email" input enforces the same shape
const EMAIL = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/;

/** @type {Record<ContactField, (value: string) => boolean>} */
const isValid = {
  name: value => value.trim().length >= MIN_NAME_LENGTH,
  email: value => EMAIL.test(value.trim()),
  message: value => value.trim().length >= MIN_MESSAGE_LENGTH
};

/**
 * @param {Partial<Record<ContactField, string>>} values
 * @returns {ContactErrors}
 */
export function validateContact(values) {
  return /** @type {ContactErrors} */ (Object.fromEntries(CONTACT_FIELDS.map(field =>
    [field, isValid[field](values[field] ?? '') ? null : `contact.errors.${field}`])));
}
