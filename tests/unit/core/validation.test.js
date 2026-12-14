import { test } from 'node:test';
import assert from 'node:assert/strict';
import { validateContact, CONTACT_FIELDS } from '../../../site/assets/js/core/validation.js';

const valid = { name: 'Ada Lovelace', email: 'ada@example.com', message: 'Merhaba, harika bir site!' };

test('validateContact: valid input has no errors', () => {
  assert.deepEqual(validateContact(valid), { name: null, email: null, message: null });
});

test('validateContact: returns an i18n key per invalid field', () => {
  assert.deepEqual(validateContact({ name: ' A ', email: 'ada@', message: 'kısa' }), {
    name: 'contact.errors.name',
    email: 'contact.errors.email',
    message: 'contact.errors.message'
  });
});

test('validateContact: lengths are measured after trimming', () => {
  assert.equal(validateContact({ ...valid, message: '   123456789   ' }).message, 'contact.errors.message');
  assert.equal(validateContact({ ...valid, message: '  1234567890  ' }).message, null);
});

test('validateContact: e-mail needs a local part, a domain and a dot, no spaces', () => {
  for (const email of ['a@b.co', ' a@b.co ', 'first.last@sub.example.org']) {
    assert.equal(validateContact({ ...valid, email }).email, null, email);
  }
  for (const email of ['', 'a@b', 'a b@c.de', '@b.co', 'a@.co.']) {
    assert.equal(validateContact({ ...valid, email }).email, 'contact.errors.email', email);
  }
});

test('validateContact: missing fields count as empty', () => {
  assert.deepEqual(Object.keys(validateContact({})), CONTACT_FIELDS);
  assert.equal(validateContact({}).name, 'contact.errors.name');
});
