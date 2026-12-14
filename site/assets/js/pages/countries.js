// Composition root for countries.html: the only place that picks concrete adapters.
import { createLocalStore } from '../adapters/storage.js';
import { createCountryRepository } from '../adapters/country-repository.js';
import { createPlaceInfoService } from '../adapters/wikipedia.js';
import { initShell } from '../ui/shell.js';
import { mountCountriesPage } from '../ui/countries-page.js';

const i18n = initShell(createLocalStore());
mountCountriesPage({ repository: createCountryRepository(), placeInfo: createPlaceInfoService(), i18n });
