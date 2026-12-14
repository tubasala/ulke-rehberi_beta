// Classic (non-module) script loaded in <head>: applies the theme before the first paint, so a
// dark-mode visitor never sees a white flash. Saved choice wins; otherwise follow the system.
(function applyInitialTheme() {
  let saved = null;
  // 'tema' is the pre-rename key; the storage adapter migrates it once the modules load
  try { saved = localStorage.getItem('dunyaRehberi.theme') ?? localStorage.getItem('tema'); } catch { /* storage blocked: follow the system */ }
  const dark = saved ? saved === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
  document.documentElement.classList.toggle('dark', dark);
})();
