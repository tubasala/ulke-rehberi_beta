// Contact form: validation rules from core, errors linked to their fields, draft kept in
// storage. The site is static, so a valid form is not sent anywhere; the page says so.
import { CONTACT_FIELDS, validateContact } from '../core/validation.js';
import { byId } from './dom.js';
import { STORAGE_KEYS } from '../core/storage-keys.js';

/** @typedef {import('../core/validation.js').ContactField} ContactField */
/** @typedef {import('../ports.js').KeyValueStore} KeyValueStore */
/** @typedef {import('../i18n/index.js').I18n} I18n */

const DRAFT_KEY = STORAGE_KEYS.contactDraft;

/**
 * @param {{ store: KeyValueStore, i18n: I18n }} deps
 */
export function mountContactPage({ store, i18n }) {
  const { t } = i18n;
  const form = byId('contactForm');
  const successEl = byId('formStatus');
  /** @param {ContactField} field @returns {HTMLInputElement} */
  const input = field => byId(field);
  const values = () => Object.fromEntries(CONTACT_FIELDS.map(field => [field, input(field).value]));

  /**
   * Shows or clears the error of one field; returns true when the field is valid.
   * @param {ContactField} field
   * @param {string|null} errorKey
   */
  function showError(field, errorKey) {
    byId(`${field}Error`).textContent = errorKey ? t(errorKey) : '';
    input(field).setAttribute('aria-invalid', String(Boolean(errorKey)));
    return !errorKey;
  }

  function restoreDraft() {
    try {
      const draft = JSON.parse(store.get(DRAFT_KEY) ?? '{}');
      for (const field of CONTACT_FIELDS) {
        if (typeof draft[field] === 'string') input(field).value = draft[field];
      }
    } catch { /* a corrupt draft is ignored */ }
  }

  // Progressive enhancement: without JavaScript the browser checks the required/minlength/email
  // attributes itself; with it, our messages replace the browser bubbles and sit next to each field.
  form.noValidate = true;

  form.addEventListener('input', (/** @type {Event} */ event) => {
    store.set(DRAFT_KEY, JSON.stringify(values()));
    const field = /** @type {ContactField} */ (/** @type {HTMLInputElement} */ (event.target).id);
    // Re-validate live only after a field was flagged, so typing is not interrupted early
    if (input(field)?.getAttribute('aria-invalid') === 'true') showError(field, validateContact(values())[field]);
  });

  form.addEventListener('submit', (/** @type {SubmitEvent} */ event) => {
    event.preventDefault();
    successEl.textContent = '';
    const errors = validateContact(values());
    const invalid = CONTACT_FIELDS.filter(field => !showError(field, errors[field]));
    if (invalid.length) {
      input(invalid[0]).focus();
      return;
    }
    form.reset();
    store.remove(DRAFT_KEY);
    successEl.textContent = t('contact.success');
  });

  restoreDraft();
}
