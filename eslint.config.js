import js from '@eslint/js';
import globals from 'globals';

export default [
  { ignores: ['node_modules/', 'site/assets/js/content/land-mask.js'] },
  js.configs.recommended,
  {
    files: ['site/assets/js/**/*.js'],
    languageOptions: { ecmaVersion: 2022, sourceType: 'module', globals: globals.browser },
    rules: {
      eqeqeq: ['error', 'smart'],
      'no-var': 'error',
      'prefer-const': 'error',
      // Proje kuralı: DOM'a yalnızca textContent / createElement ile yazılır (XSS'e karşı)
      'no-restricted-syntax': ['error',
        { selector: "MemberExpression[property.name=/^(innerHTML|outerHTML)$/]", message: 'innerHTML yerine textContent veya createElement kullan.' },
        { selector: "CallExpression[callee.property.name='insertAdjacentHTML']", message: 'insertAdjacentHTML yerine DOM API kullan.' },
        { selector: "CallExpression[callee.object.name='document'][callee.property.name='write']", message: 'document.write kullanma.' }]
    }
  },
  {
    // Classic scripts in <head> (they must run before first paint or before the page renders)
    files: ['site/assets/js/theme-init.js', 'site/assets/js/redirect.js'],
    languageOptions: { sourceType: 'script' }
  },
  {
    files: ['tests/**/*.js', 'scripts/**/*.js', '*.config.js'],
    languageOptions: { ecmaVersion: 2022, sourceType: 'module', globals: globals.node }
  },
  {
    // page.evaluate() callbacks run in the browser
    files: ['tests/e2e/**/*.js'],
    languageOptions: { globals: { ...globals.node, ...globals.browser } }
  }
];
