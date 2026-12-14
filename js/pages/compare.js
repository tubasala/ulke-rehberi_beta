// Composition root for karsilastir.html (the file name is a public URL and stays Turkish).
import { createLocalStore } from '../adapters/storage.js';
import { createCountryRepository } from '../adapters/country-repository.js';
import { createIndicatorService } from '../adapters/world-bank.js';
import { initShell } from '../ui/shell.js';
import { mountComparePage } from '../ui/compare-page.js';

const i18n = initShell(createLocalStore());
mountComparePage({ repository: createCountryRepository(), indicators: createIndicatorService(), i18n });
