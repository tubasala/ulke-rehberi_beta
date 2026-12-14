// Composition root for index.html.
import { createLocalStore } from '../adapters/storage.js';
import { createCountryRepository } from '../adapters/country-repository.js';
import { createWeatherService } from '../adapters/open-meteo.js';
import { createPlaceInfoService, createPhotoService } from '../adapters/wikipedia.js';
import { initShell } from '../ui/shell.js';
import { byId } from '../ui/dom.js';
import { mountGlobe } from '../ui/globe-view.js';
import { mountMotionToggle } from '../ui/motion.js';
import { mountClocks } from '../ui/clocks-view.js';
import { mountDaily } from '../ui/daily-view.js';
import { mountNews } from '../ui/news-view.js';

const i18n = initShell(createLocalStore());
mountMotionToggle(byId('motionBtn'), mountGlobe(byId('globe'), i18n));
mountClocks(byId('clockWall'), i18n);
mountDaily({ repository: createCountryRepository(), weather: createWeatherService(), placeInfo: createPlaceInfoService(), i18n });
mountNews({ photos: createPhotoService(), i18n });
