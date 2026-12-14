// "Hello" in the main language of 20 countries, shown as speech bubbles on the home globe.
// Country and language names are localized with Intl from the codes.

/**
 * @typedef {object} Greeting
 * @property {number} lat Degrees
 * @property {number} lon Degrees
 * @property {string} text Greeting in the local language
 * @property {string} country ISO 3166-1 alpha-2
 * @property {string} language BCP 47 language code
 */

/** @type {Greeting[]} */
export const GREETINGS = [
  { lat: 39, lon: 35, text: 'Selam!', country: 'TR', language: 'tr' },
  { lat: 46.5, lon: 2.5, text: 'Salut !', country: 'FR', language: 'fr' },
  { lat: 40, lon: -3.5, text: '¡Hola!', country: 'ES', language: 'es' },
  { lat: 51, lon: 10, text: 'Hallo!', country: 'DE', language: 'de' },
  { lat: 42.5, lon: 12.5, text: 'Ciao!', country: 'IT', language: 'it' },
  { lat: 39, lon: 22, text: 'Γεια σου!', country: 'GR', language: 'el' },
  { lat: 62, lon: 15, text: 'Hej!', country: 'SE', language: 'sv' },
  { lat: 57, lon: 60, text: 'Привет!', country: 'RU', language: 'ru' },
  { lat: 26, lon: 30, text: 'مرحبا!', country: 'EG', language: 'ar' },
  { lat: 32, lon: 53, text: 'سلام!', country: 'IR', language: 'fa' },
  { lat: 22, lon: 79, text: 'नमस्ते!', country: 'IN', language: 'hi' },
  { lat: 35, lon: 103, text: '你好！', country: 'CN', language: 'zh' },
  { lat: 36, lon: 138, text: 'こんにちは！', country: 'JP', language: 'ja' },
  { lat: 15, lon: 101, text: 'สวัสดี!', country: 'TH', language: 'th' },
  { lat: -2, lon: 115, text: 'Halo!', country: 'ID', language: 'id' },
  { lat: -25, lon: 134, text: "G'day!", country: 'AU', language: 'en' },
  { lat: 0.5, lon: 38, text: 'Jambo!', country: 'KE', language: 'sw' },
  { lat: 9.5, lon: 8, text: 'Sannu!', country: 'NG', language: 'ha' },
  { lat: -10, lon: -52, text: 'Olá!', country: 'BR', language: 'pt' },
  { lat: 39, lon: -98, text: 'Hey!', country: 'US', language: 'en' }
];
