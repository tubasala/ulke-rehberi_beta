# Dünya Rehberi

- **Canlı site:** https://tubasala.github.io/ulke-rehberi_beta/
- **GitHub deposu:** https://github.com/tubasala/ulke-rehberi_beta

CEN303 Web Mobil Programlama final projesi. Yalnızca HTML, CSS ve JavaScript ile (çerçeve veya
kütüphane olmadan) yazılmış, çok sayfalı, duyarlı ve etkileşimli bir ülke rehberi.

## Sitenin amacı

Dünya Rehberi, ülkeleri keşfetmeyi kolay ve eğlenceli hale getirir: her gün yeni bir "günün
ülkesi" ve başkentindeki canlı hava durumu, 250 ülkenin aranabilir listesi, bayrak bilmece oyunu,
iki ülkeyi Dünya Bankası verileriyle yan yana karşılaştırma, dünya saatleri ve ülkeler hakkında
az bilinen bilgiler. Arayüz Türkçe ve İngilizcedir; açık/koyu tema, klavye ve ekran okuyucu
desteği vardır.

## Sayfalar

| Sayfa | Kısa açıklama |
|---|---|
| [index.html](index.html) | Ana sayfa: dönen noktalı dünya ve 20 dilde "Selam" balonları (durdurulabilir), 8 dünya saati, günün ülkesi (bayrak, başkentte hava durumu, detay penceresi), az bilinen 5 bilgi (kaynaklar ve lisanslı Vikipedi fotoğrafları), her gün değişen 5 gezilecek yer |
| [countries.html](countries.html) | Ülkeler: Türkçe veya İngilizce ad ile arama (ç, ş, ı gibi harfler olmadan da bulur), kıta filtresi, ada veya nüfusa göre sıralama, sınır komşuları ve gezilecek yerlerle detay penceresi; seçimler adres çubuğunda saklanır |
| [quiz.html](quiz.html) | Bayrak oyunu: 10 soru, 4 seçenek; birbirine çok benzeyen bayraklar aynı soruda çıkmaz; en yüksek puan saklanır |
| [compare.html](compare.html) | Karşılaştır: iki ülkenin nüfusu, 0-14 yaş oranı, ortalama yaşam süresi (Dünya Bankası), canlı yerel saati, dilleri, para birimi ve kara komşuları; yüksek değer vurgulanır |
| [contact.html](contact.html) | İletişim: doğrulamalı form, hata mesajları alanın yanında, taslak otomatik saklanır (statik site olduğu için mesaj gönderilmez, sayfa bunu açıkça belirtir) |

Ayrıca: [404.html](404.html) (bulunamayan sayfa) ve eski adreslerin yönlendirmeleri
([oyun.html](oyun.html) → quiz.html, [karsilastir.html](karsilastir.html) → compare.html).

## Gereksinimlerin karşılandığı yerler

Satır numaraları koddan otomatik üretilir (`npm run readme`); bir test, tablonun kodla uyumlu
olduğunu her değişiklikte kontrol eder (`tests/unit/readme.test.js`). Bağlantılar GitHub'da ilgili
satırı açar.

<!-- requirements:start (npm run readme ile üretilir) -->
| Katman | Gereksinim | Nerede (dosya, satır) |
|---|---|---|
| HTML | En az 3 ayrı sayfa ve tüm sayfalarda ortak gezinme menüsü | [index.html, 52. satır](index.html#L52) (menü (5 sayfada aynı))<br>[countries.html, 41. satır](countries.html#L41)<br>[quiz.html, 41. satır](quiz.html#L41)<br>[compare.html, 41. satır](compare.html#L41)<br>[contact.html, 41. satır](contact.html#L41) |
| HTML | Anlamsal etiketler: header, nav, main, section, article, footer | [index.html, 49. satır](index.html#L49) (header)<br>[index.html, 67. satır](index.html#L67) (main)<br>[index.html, 68. satır](index.html#L68) (section)<br>[index.html, 87. satır](index.html#L87) (article)<br>[index.html, 132. satır](index.html#L132) (footer) |
| HTML | meta viewport etiketi | [index.html, 5. satır](index.html#L5) |
| HTML | Doğrulama nitelikli form (required, type="email", minlength) | [contact.html, 66. satır](contact.html#L66) (required, minlength)<br>[contact.html, 71. satır](contact.html#L71) (type="email") |
| HTML | Görsellerde anlamlı alt metin | [quiz.html, 67. satır](quiz.html#L67) (statik)<br>[js/ui/countries-page.js, 74. satır](js/ui/countries-page.js#L74) (dinamik (ör. "Almanya bayrağı")) |
| CSS | Tek bir harici stil dosyası | [index.html, 31. satır](index.html#L31) |
| CSS | Flexbox | [css/style.css, 156. satır](css/style.css#L156) (.site-header) |
| CSS | CSS Grid | [css/style.css, 338. satır](css/style.css#L338) (.grid (ülke kartları))<br>[css/style.css, 564. satır](css/style.css#L564) (.hero-inner) |
| CSS | En az iki kırılma noktalı medya sorgusu (telefon, tablet, masaüstü) | [css/style.css, 1193. satır](css/style.css#L1193) (tablet)<br>[css/style.css, 1217. satır](css/style.css#L1217) (telefon) |
| CSS | Mobilde açılıp kapanan menü | [css/style.css, 1230. satır](css/style.css#L1230) (CSS)<br>[js/ui/shell.js, 17. satır](js/ui/shell.js#L17) (JS) |
| CSS | CSS değişkenleri (:root) | [css/style.css, 11. satır](css/style.css#L11) |
| CSS | Geçiş (transition) ve animasyon | [css/style.css, 235. satır](css/style.css#L235) (transition)<br>[css/style.css, 471. satır](css/style.css#L471) (@keyframes) |
| CSS | :hover ve :focus durumları | [css/style.css, 1154. satır](css/style.css#L1154) (:hover)<br>[css/style.css, 125. satır](css/style.css#L125) (:focus-visible)<br>[css/style.css, 1141. satır](css/style.css#L1141) (:focus) |
| JavaScript: DOM ve olaylar | Harici .js dosyası, satır içi olay (onclick) yok | [index.html, 45. satır](index.html#L45) |
| JavaScript: DOM ve olaylar | addEventListener ile en az 3 farklı olay | [js/ui/shell.js, 20. satır](js/ui/shell.js#L20) (click)<br>[js/ui/countries-page.js, 106. satır](js/ui/countries-page.js#L106) (input)<br>[js/ui/countries-page.js, 107. satır](js/ui/countries-page.js#L107) (change)<br>[js/ui/contact-page.js, 55. satır](js/ui/contact-page.js#L55) (submit)<br>[js/ui/shell.js, 21. satır](js/ui/shell.js#L21) (keydown) |
| JavaScript: DOM ve olaylar | JSON verisinden createElement ile dinamik öğeler | [js/ui/dom.js, 21. satır](js/ui/dom.js#L21) (el())<br>[js/ui/countries-page.js, 56. satır](js/ui/countries-page.js#L56) (ülke kartı) |
| JavaScript: DOM ve olaylar | Arama veya filtreleme | [js/core/countries.js, 15. satır](js/core/countries.js#L15) (arama + kıta filtresi)<br>[js/core/countries.js, 32. satır](js/core/countries.js#L32) (sıralama) |
| JavaScript: DOM ve olaylar | classList ile görünüm değiştirme (karanlık mod, menü) | [js/ui/shell.js, 37. satır](js/ui/shell.js#L37) (karanlık mod) |
| JavaScript: veri | fetch ve async/await ile veri çekme (data.json ve ücretsiz API) | [js/adapters/http.js, 26. satır](js/adapters/http.js#L26) (await fetch(...))<br>[js/adapters/country-repository.js, 12. satır](js/adapters/country-repository.js#L12) (data.json)<br>[js/adapters/open-meteo.js, 7. satır](js/adapters/open-meteo.js#L7) (Open-Meteo API) |
| JavaScript: veri | Yükleniyor ve hata durumlarının ekranda gösterilmesi | [countries.html, 87. satır](countries.html#L87) (yükleniyor)<br>[js/ui/countries-page.js, 116. satır](js/ui/countries-page.js#L116) (hata) |
| JavaScript: veri | localStorage ile bilgi saklama (tema, dil, form taslağı, en yüksek puan) | [js/adapters/storage.js, 32. satır](js/adapters/storage.js#L32) (kayıt)<br>[js/core/storage-keys.js, 7. satır](js/core/storage-keys.js#L7) (anahtarlar) |
| JavaScript: form | Gönderimde JavaScript ile doğrulama (preventDefault) | [js/ui/contact-page.js, 56. satır](js/ui/contact-page.js#L56) |
| JavaScript: form | Hata mesajları ilgili alanın yanında | [contact.html, 67. satır](contact.html#L67) (HTML)<br>[js/ui/contact-page.js, 29. satır](js/ui/contact-page.js#L29) (JS) |
| JavaScript: form | Başarılı gönderimde geri bildirim | [js/ui/contact-page.js, 66. satır](js/ui/contact-page.js#L66) |
| Güvenli kodlama | Ekrana yalnızca textContent ile yazma (innerHTML yok) | [js/ui/dom.js, 22. satır](js/ui/dom.js#L22) (textContent)<br>[eslint.config.js, 16. satır](eslint.config.js#L16) (innerHTML yasağı (lint kuralı)) |
| Güvenli kodlama | API anahtarı depoda yok (yalnızca anahtarsız API) | [js/adapters/world-bank.js, 22. satır](js/adapters/world-bank.js#L22) (ör. Dünya Bankası) |
<!-- requirements:end -->

**Notlar:**

- `<article>` öğeleri statik HTML'de ana sayfadaki günün ülkesi kartında ([index.html](index.html))
  ve bayrak oyununun soru kartında ([quiz.html](quiz.html)) bulunur; ülke kartları, bilgi kartları
  ve gezilecek yerler `data.json` ile içerik dosyalarından JavaScript ile `<article>`/`<li>` olarak
  üretilir.
- [index.html](index.html) içindeki `<script type="application/ld+json">` çalıştırılan bir betik
  değil, arama motorları için yapılandırılmış veridir (JSON); sayfada satır içi JavaScript veya
  `onclick` gibi satır içi olay yoktur.
- İletişim formunda `required`, `minlength` ve `type="email"` nitelikleri JavaScript kapalıyken
  tarayıcı tarafından uygulanır; JavaScript açıkken aynı kurallar alanların yanında Türkçe/İngilizce
  mesajlarla gösterilir.

**Kod yönetimi:**

- Klasör yapısı: [css/](css/), [js/](js/), [img/](img/), [data.json](data.json); testler
  [tests/](tests/), belgeler [docs/](docs/).
- Commit mesajları anlamlı ve düzenlidir; her commit neyin ve neden değiştiğini açıklar
  ([commit geçmişi](https://github.com/tubasala/ulke-rehberi_beta/commits/main)).
- Açıklayıcı adlar: ör. `filterCountries`, `pickDailyCountry`, `buildRound`, `validateContact`,
  `dailyCard`, `firstCountry`.
- Kütüphane yok: sayfalar hiçbir kütüphane yüklemez (yalnızca Google Fonts, briefte izin verilen).
  `package.json` yalnızca geliştirme araçları içindir (lint ve testler); siteye dahil değildir.

**Yayına alma:** GitHub Pages, ayarlarda `main` dalının kökü seçilerek
(Settings → Pages → Deploy from a branch → `main` / root).

## Kullanılan API'ler ve veriler (hepsi anahtarsız)

| Kaynak | Ne için | Lisans |
|---|---|---|
| [data.json](data.json): [REST Countries v3.1 verisi (mledoze/countries)](https://github.com/mledoze/countries) + [Dünya Bankası nüfusu](https://github.com/datasets/population) | Ülke adı, başkent, kıta, nüfus, diller, para birimi, komşular, gezilecek yerler. REST Countries artık API anahtarı istediği ve anahtar herkese açık depoya konamayacağı için yerel dosya kullanıldı. | ODbL / CC BY 4.0 |
| [Open-Meteo](https://open-meteo.com) (geocoding + forecast) | Başkentin koordinatı ve anlık hava durumu | CC BY 4.0 |
| [Dünya Bankası API](https://data.worldbank.org) | Ortalama yaşam süresi (`SP.DYN.LE00.IN`), 0-14 yaş nüfus oranı (`SP.POP.0014.TO.ZS`) | CC BY 4.0 |
| [Vikipedi](https://www.wikipedia.org) (tr/en arama ve REST media-list) | Gezilecek yerlerin kısa bilgisi ve fotoğrafları; her fotoğraf yazar ve lisans sayfasına bağlanır | CC BY-SA |
| [flagcdn.com](https://flagcdn.com) | Bayrak görselleri | ücretsiz kullanım |
| Tarayıcının `Intl` API'si | Ülke, dil ve para birimi adlarının Türkçe/İngilizce karşılıkları, sayı ve tarih biçimleri | — |

Az bilinen bilgiler; Britannica, CIA World Factbook, CNN, Vatican News, EBSCO, ESA, World Economic
Forum ve IMF gibi kaynaklardan okunup kendi cümlelerimizle özetlendi; her bilginin kaynakları
detay penceresinde bağlantı olarak verilir.

## Ekran görüntüleri

`npm run screenshots` ile üretilir ([docs/screenshots/](docs/screenshots/)).

| Sayfa | Masaüstü | Telefon |
|---|---|---|
| Ana sayfa | <img src="docs/screenshots/home-desktop.png" alt="Ana sayfa, masaüstü" width="420"> | <img src="docs/screenshots/home-phone.png" alt="Ana sayfa, telefon" width="160"> |
| Ülkeler | <img src="docs/screenshots/countries-desktop.png" alt="Ülkeler sayfası, masaüstü" width="420"> | <img src="docs/screenshots/countries-phone.png" alt="Ülkeler sayfası, telefon" width="160"> |
| Bayrak oyunu | <img src="docs/screenshots/quiz-desktop.png" alt="Bayrak oyunu, masaüstü" width="420"> | <img src="docs/screenshots/quiz-phone.png" alt="Bayrak oyunu, telefon" width="160"> |
| Karşılaştır | <img src="docs/screenshots/compare-desktop.png" alt="Karşılaştırma sayfası, masaüstü" width="420"> | <img src="docs/screenshots/compare-phone.png" alt="Karşılaştırma sayfası, telefon" width="160"> |
| İletişim | <img src="docs/screenshots/contact-desktop.png" alt="İletişim sayfası, masaüstü" width="420"> | <img src="docs/screenshots/contact-phone.png" alt="İletişim sayfası, telefon" width="160"> |

## Asgari gereksinimlerin ötesinde (artı puan)

| Ek özellik | Nerede |
|---|---|
| İki dil (Türkçe/İngilizce): metin katalogları, `Intl` ile yerelleştirilmiş ülke/dil/para birimi adları, dil seçimi saklanır | [js/i18n/](js/i18n/), [js/ui/shell.js](js/ui/shell.js) |
| Erişilebilirlik (WCAG 2.2 AA): klavye ile kullanım, "içeriğe geç" bağlantısı, odak yönetimli `<dialog>`, kontrastı ölçülmüş renkler, animasyonu durdurma düğmesi; otomatik axe denetimi | [tests/e2e/accessibility.spec.js](tests/e2e/accessibility.spec.js) |
| Otomatik testler: birim testleri (node:test) ve uçtan uca testler (Playwright) | [tests/](tests/) |
| Katmanlı mimari (ports & adapters), JSDoc tipleri ve `tsc` ile tip denetimi | [docs/architecture.md](docs/architecture.md) |
| Güvenlik: Content Security Policy, referrer politikası, `innerHTML` yasağı lint kuralı, [SECURITY.md](SECURITY.md) | her HTML sayfasının `<head>` bölümü |
| Kalite denetimi: ESLint, Stylelint, html-validate; her push'ta GitHub Actions | [.github/workflows/ci.yml](.github/workflows/ci.yml) |
| SEO ve paylaşım: açıklama, canonical, Open Graph görseli, sitemap, 404 sayfası | [sitemap.xml](sitemap.xml), [404.html](404.html) |
| Yüklenebilir web uygulaması: manifest ve ikonlar | [manifest.webmanifest](manifest.webmanifest) |
| Performans: dünya animasyonu yalnızca görünürken çalışır, kare başına ~13 çizim çağrısı | [js/ui/globe-view.js](js/ui/globe-view.js) |
| Mimari kararlar ve kalite kontrol listesi | [docs/adr/](docs/adr/README.md), [docs/quality-checklist.md](docs/quality-checklist.md) |

## Yapay zekâ kullanım beyanı

Briefin kuralı gereği yapay zekânın **nerede ve nasıl** kullanıldığı aşağıda belirtilmiştir.

| Ne | Araç | Nasıl |
|---|---|---|
| İlk sürümün kod iskeleti (tüm sayfalar, ilk CSS ve JS) | Claude (Anthropic) | İstem ile üretildi, ardından incelenip çalıştırılarak test edildi |
| Kod incelemesi ve yeniden yapılandırma (`quality-overhaul` dalı) | Claude Code (Anthropic) | Hata ve eksik tespiti; JS'nin modüllere ve katmanlara ayrılması; hataların düzeltilmesi (iletişim formu, karşılaştırma sayfası, arama, hava durumu metni); CSS'in yeniden düzenlenmesi; erişilebilirlik, güvenlik ve SEO eklemeleri. Her değişiklik ayrı bir commit; Claude'un yazdığı commit'lerde `Co-Authored-By: Claude` satırı vardır |
| Testler, lint ve CI yapılandırması | Claude Code | Birim ve uçtan uca testler, lint/tip denetimi ayarları, GitHub Actions |
| İngilizce çeviriler | Claude Code | Arayüz metinleri ([js/i18n/en.js](js/i18n/en.js)) ve bilgi/yer metinlerinin İngilizcesi ([js/content/](js/content/)) |
| Belgeler | Claude Code | Bu README, [docs/](docs/), [CONTRIBUTING.md](CONTRIBUTING.md), [SECURITY.md](SECURITY.md) |
| Görseller | Claude Code | Paylaşım görseli ve ikonlar, [scripts/render-images.js](scripts/render-images.js) ile koddan üretildi |
| Kodun açıklaması | — | Her dosyanın ne yaptığı Türkçe olarak [docs/kod-rehberi.md](docs/kod-rehberi.md) belgesinde anlatılır |

### Yazarın kendi katkısı

- **Konu ve kapsam:** Ülke rehberi konusunu ve sitenin bölümlerini (günün ülkesi, ülke listesi,
  bayrak oyunu, ülke karşılaştırma, dünya saatleri, iletişim formu) ben seçtim ve planladım.
- **İçerik ve kaynaklar:** Az bilinen 5 bilgiyi ve 20 gezilecek yeri seçtim; Britannica, CIA World
  Factbook, CNN, Vatican News, EBSCO, ESA, World Economic Forum ve IMF gibi kaynakları okuyup
  bilgileri kendi cümlelerimle Türkçe özetledim ve kaynak bağlantılarını ekledim.
- **Veri:** [data.json](data.json) dosyasını REST Countries v3.1 verisi (mledoze/countries) ile Dünya
  Bankası nüfus verisini birleştirerek hazırladım ve ülkelere gezilecek yerleri ekledim.
- **Tasarım ve test:** Renkleri ve genel görünümü seçtim; yapay zekâ ile üretilen kodu inceledim,
  çalıştırdım ve siteyi telefonda ve bilgisayarda deneyerek düzeltilmesi gereken yerleri belirledim.

## Yerelde çalıştırma

Modüller ve `fetch`, dosyayı çift tıklayarak açınca (`file://`) tarayıcı tarafından engellenir;
bu durumda sayfa bunu açıklayan bir uyarı ve canlı site bağlantısı gösterir. Yerelde şu
yollardan biriyle açın:

- VS Code **Live Server** eklentisi ile `index.html`, veya
- Node.js 22+ ve Python 3 ile:

```bash
npm ci
npm run serve      # http://localhost:8899
npm run check      # lint, tip denetimi, birim ve uçtan uca testler
```

## Teslim

```bash
npm run package -- AdSoyad OgrenciNo   # dist/AdSoyad_OgrenciNo.zip
```

Zip son commit'ten oluşturulur; `node_modules` ve test çıktıları içermez.

## Geliştirici belgeleri

Teknik belgeler İngilizcedir: [docs/architecture.md](docs/architecture.md) (yapı ve katmanlar),
[docs/adr/](docs/adr/README.md) (mimari kararlar), [docs/quality-checklist.md](docs/quality-checklist.md)
(WCAG, SEO, performans, güvenlik), [CONTRIBUTING.md](CONTRIBUTING.md), [SECURITY.md](SECURITY.md),
[CHANGELOG.md](CHANGELOG.md).
