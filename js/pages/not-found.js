// Composition root for 404.html: only the site shell (translations, menu, theme, language).
import { createLocalStore } from '../adapters/storage.js';
import { initShell } from '../ui/shell.js';

initShell(createLocalStore());
