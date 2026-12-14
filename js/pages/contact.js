// Composition root for contact.html.
import { createLocalStore } from '../adapters/storage.js';
import { initShell } from '../ui/shell.js';
import { mountContactPage } from '../ui/contact-page.js';

const store = createLocalStore();
const i18n = initShell(store);
mountContactPage({ store, i18n });
