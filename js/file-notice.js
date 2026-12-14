// Classic (non-module) script: browsers refuse to load ES modules and fetch() from file://, so a
// page opened by double-clicking index.html would stay empty. This explains why and links to the
// live site. It is plain text in both languages because the translation modules cannot load here.
(function showFileProtocolNotice() {
  if (location.protocol !== 'file:') return;
  const LIVE_SITE = 'https://tubasala.github.io/ulke-rehberi_beta/';

  function render() {
    const notice = document.createElement('div');
    notice.className = 'file-notice';
    notice.setAttribute('role', 'alert');
    const turkish = document.createElement('p');
    turkish.lang = 'tr';
    turkish.textContent = 'Bu sayfa dosyadan açıldı. Tarayıcılar dosyadan açılan sayfalarda JavaScript modüllerini ve veri dosyasını engeller. Siteyi canlı adresten açın ya da VS Code Live Server veya "npm run serve" ile çalıştırın: ';
    const english = document.createElement('p');
    english.lang = 'en';
    english.textContent = 'This page was opened from a file. Browsers block JavaScript modules and the data file for pages opened from disk. Open the live site, or serve the folder with VS Code Live Server or "npm run serve": ';
    for (const paragraph of [turkish, english]) {
      const link = document.createElement('a');
      link.href = LIVE_SITE;
      link.textContent = LIVE_SITE;
      paragraph.append(link);
      notice.append(paragraph);
    }
    document.body.prepend(notice);
  }

  if (document.body) render();
  else document.addEventListener('DOMContentLoaded', render);
})();
