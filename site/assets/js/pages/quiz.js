// Composition root for quiz.html.
import { createLocalStore } from '../adapters/storage.js';
import { createCountryRepository } from '../adapters/country-repository.js';
import { initShell } from '../ui/shell.js';
import { mountQuizPage } from '../ui/quiz-page.js';

const store = createLocalStore();
const i18n = initShell(store);
mountQuizPage({ repository: createCountryRepository(), store, i18n });
