# Kod rehberi

Bu belge, projenin kodunu baştan sona Türkçe olarak açıklar: bir sayfa açıldığında ne olur, her
dosya ne işe yarar, önemli özellikler adım adım nasıl çalışır. Briefte belirtildiği gibi kod
hakkında yazılı açıklama istenirse bu belge temel alınabilir. Teknik ayrıntılar İngilizce olarak
[architecture.md](architecture.md) ve [adr/](adr/README.md) içindedir.

## 1. Bir sayfa açılınca sırayla ne olur?

Örnek: `countries.html`.

1. Tarayıcı HTML'i okur. `<head>` içindeki **Content-Security-Policy** etiketi, sayfanın hangi
   adreslerden betik, görsel ve veri yükleyebileceğini sınırlar (güvenlik).
2. `js/theme-init.js` (normal betik) hemen çalışır: kayıtlı tema ya da işletim sisteminin teması
   koyuysa `<html>` etiketine `dark` sınıfını ekler. Böylece sayfa beyaz yanıp sönmez.
3. `js/file-notice.js` (normal betik, `defer`): sayfa dosyadan (`file://`) açıldıysa uyarı
   gösterir; sunucudan açıldıysa hiçbir şey yapmaz.
4. `js/pages/countries.js` (**ES modülü**, `type="module"`) çalışır. Bu dosya yalnızca parçaları
   birbirine bağlar ("composition root"):
   - `createLocalStore()` → localStorage'a güvenli erişim,
   - `initShell(store)` → dili seçer, sayfadaki metinleri çevirir, menü/tema/dil düğmelerini bağlar,
   - `mountCountriesPage({ repository, placeInfo, i18n })` → sayfanın asıl işini başlatır.
5. `mountCountriesPage` `data.json` dosyasını `fetch` ile ister, "Ülkeler yükleniyor…" yazısı
   görünür; veri gelince kartlar `createElement` ile oluşturulur. Hata olursa ekranda hata mesajı
   gösterilir.

## 2. Klasörler ve katmanlar

```
js/
  core/       Saf mantık: DOM, fetch, localStorage yok. Node'da test edilir.
  adapters/   Dış dünya: data.json, Open-Meteo, Dünya Bankası, Vikipedi, localStorage.
  i18n/       Türkçe/İngilizce metinler ve Intl ile biçimlendirme.
  ui/         Sayfaların görünümü: DOM oluşturma, olay dinleyicileri.
  pages/      Her HTML sayfası için bağlantı dosyası (hangi adaptör hangi görünüme).
  content/    İçerik: az bilinen bilgiler, gezilecek yerler, selamlar, dünya haritası maskesi.
```

**Neden böyle?** Mantık (`core/`) ekrandan ve ağdan ayrı olunca tarayıcı açmadan, saniyeler
içinde test edilebilir. Bir API değişirse yalnızca ilgili adaptör değişir. Bu yapıya "ports and
adapters" (portlar ve adaptörler) denir: `js/ports.js` dosyası görünümlerin dış dünyadan neye
ihtiyaç duyduğunu tanımlar, `adapters/` bu ihtiyaçları gerçek servislerle karşılar.

### Dosyalar tek tek

| Dosya | Görevi |
|---|---|
| `core/countries.js` | `filterCountries`: Türkçe ad, İngilizce ad ve resmî ad içinde arar, kıtaya göre süzer. `sortCountries`: ada (Türkçe alfabe sırasıyla) veya nüfusa göre sıralar; nüfusu bilinmeyenler hep sonda. |
| `core/text.js` | `foldText`: aramada büyük/küçük harf ve aksanları yok sayar ("Côte" → "cote", "İSVİÇRE" → "isvicre"). |
| `core/daily.js` | `pickDailyCountry`: tarihten türetilen sayı ile o günün ülkesini seçer; aynı gün herkese aynı ülke. `pickDailyItems`: günün 5 yerini seçer. |
| `core/random.js` | Tohumlu rastgele sayı üreteci (aynı tohum → aynı sonuç), `dayKey` (ör. 20261214), karıştırma (Fisher–Yates). |
| `core/quiz.js` | `buildRound`: 10 soru, her soruda 4 seçenek; birbirine benzeyen bayraklar (Romanya/Çad gibi) aynı soruda çıkmaz. |
| `core/validation.js` | `validateContact`: ad ≥ 2, mesaj ≥ 10 karakter, e-posta biçimi; hata varsa çeviri anahtarı döndürür. |
| `core/weather.js` | Open-Meteo hava kodunu (WMO) "açık", "yağmurlu" gibi bir duruma çevirir. |
| `core/compare.js` | `higherSide`: karşılaştırmada hangi sütunun değeri yüksek (vurgu için). |
| `core/storage-keys.js` | localStorage anahtar adları (`theme`, `locale`, `quizBestScore`, `contactDraft`) ve eski Türkçe adların karşılıkları. |
| `adapters/http.js` | `fetchJson`: `fetch` + `await`; 8 saniyede yanıt gelmezse iptal eder, hatalı durum kodunda hata fırlatır. |
| `adapters/country-repository.js` | `data.json` dosyasını bir kez yükler ve paylaşır; hata olursa bir sonraki denemede tekrar ister. |
| `adapters/open-meteo.js` | Başkentin koordinatını bulur, sonra anlık sıcaklık ve hava kodunu alır. |
| `adapters/world-bank.js` | Yaşam süresi ve 0-14 yaş oranının en son değerini alır. |
| `adapters/wikipedia.js` | Gezilecek yerlerin özetini ve fotoğraflarını alır; her fotoğrafa lisans sayfası bağlantısı ekler. |
| `adapters/storage.js` | localStorage'a `try/catch` ile erişir (çerezler kapalıysa tarayıcı hata verir, sayfa bozulmaz); eski anahtarları yenilerine taşır. |
| `i18n/tr.js`, `i18n/en.js` | Tüm arayüz metinleri; `{city}` gibi yer tutucular. |
| `i18n/index.js` | `t('anahtar', { değerler })` çeviri fonksiyonu; `Intl.DisplayNames` ile ülke/dil/para birimi adları ("Germany" → "Almanya"); sayı ve tarih biçimi. |
| `ui/shell.js` | Her sayfada: dil seçimi, statik metinlerin çevrilmesi, mobil menü (`classList.toggle('open')`), karanlık mod (`classList.toggle('dark')`), dil bağlantısı. |
| `ui/i18n-dom.js` | HTML'deki `data-i18n` etiketli öğelerin metnini seçili dile çevirir. |
| `ui/dom.js` | `el()`, `image()`, `externalLink()`: öğeleri `createElement` ile oluşturur, metni yalnızca `textContent` ile yazar. |
| `ui/dialog.js` | Yerel `<dialog>` öğesi: odak pencere içinde kalır, Escape kapatır, kapanınca odak açan düğmeye döner. |
| `ui/countries-page.js` | Ülkeler sayfası: arama/filtre/sıralama olayları, kartlar, detay penceresi, adres çubuğunda durum (`?q=&region=&sort=`). |
| `ui/quiz-page.js` | Bayrak oyunu: soru gösterme, cevap kontrolü, puan, en yüksek puanı saklama. |
| `ui/compare-page.js` | Karşılaştırma tablosu; Dünya Bankası verisi geç gelse bile doğru satırları günceller. |
| `ui/contact-page.js` | Form: gönderimde `preventDefault`, alan yanında hata, başarı mesajı, taslak saklama. |
| `ui/daily-view.js`, `ui/facts-view.js`, `ui/clocks-view.js`, `ui/globe-view.js`, `ui/motion.js` | Ana sayfanın bölümleri: günün ülkesi, az bilinenler ve 5 yer, SVG saatler, canvas dünya, animasyonu durdurma düğmesi. |
| `ui/country-facts.js`, `ui/visit.js` | Detay pencerelerindeki bilgi listesi ve "Gezilecek yerler" kartları. |
| `pages/*.js` | Her sayfanın başlangıç dosyası; yalnızca bağlantı kurar. |
| `theme-init.js`, `file-notice.js`, `redirect.js` | Modül olmayan küçük betikler: tema yanıp sönmesini önleme, `file://` uyarısı, eski adreslerden yönlendirme. |

## 3. Bir özelliği baştan sona izlemek: ülke arama

1. Kullanıcı arama kutusuna yazar → `input` olayı (`countries-page.js`).
2. `render()` çağrılır: `filterCountries(countries, { query, region }, nameOf)` eşleşen ülkeleri
   bulur; `nameOf` ülkenin seçili dildeki adını verir (`i18n.countryName`).
3. `sortCountries(...)` sonucu sıralar.
4. Her ülke için `card(country)` bir `<li><article>` oluşturur: bayrak (`alt="Almanya bayrağı"`),
   ad, başkent, nüfus, dil ve "Detay" düğmesi. Metinler `textContent` ile yazılır, bu yüzden
   kullanıcı girdisi HTML olarak yorumlanamaz (XSS'e karşı güvenli).
5. `list.replaceChildren(...)` eski kartları yenileriyle değiştirir; durum satırı "N ülke
   gösteriliyor." olur (`role="status"` sayesinde ekran okuyucu bunu okur).
6. Arama, `history.replaceState` ile adres çubuğuna yazılır; sayfa yenilenince geri yüklenir.

## 4. Veri çekme, yükleniyor ve hata durumları

```js
export async function fetchJson(url, { fetch = globalThis.fetch.bind(globalThis), timeoutMs = DEFAULT_TIMEOUT_MS } = {}) {
  // `fetch` is the browser's fetch unless a test passes a fake one
  const response = await fetch(url, { signal: AbortSignal.timeout(timeoutMs), headers: { Accept: 'application/json' } });
  if (!response.ok) throw new HttpError(url, response.status);
  return response.json();
}
```

- `await fetch(...)` yanıtı bekler; `response.ok` değilse hata fırlatılır. Testler `fetch` yerine sahte bir fonksiyon verir, böylece ağ olmadan çalışır.
- Görünüm bu çağrıyı `try { … } catch { … }` içinde yapar: başarılıysa içerik çizilir, değilse
  `t('common.loadError')` mesajı kırmızı olarak gösterilir.
- Yükleniyor durumu HTML'de hazırdır ("Ülkeler yükleniyor…") ve veri gelince değiştirilir.

## 5. localStorage

Saklanan bilgiler: tema, dil, bayrak oyunundaki en yüksek puan, iletişim formu taslağı.
`adapters/storage.js` her erişimi `try/catch` ile yapar çünkü çerezler kapalıyken tarayıcı
localStorage'a erişimde hata fırlatır; bu durumda tercih yalnızca o ziyaret boyunca geçerli olur.

## 6. Form doğrulama

1. `submit` olayı → `event.preventDefault()` (sayfa yenilenmez).
2. `validateContact(values)` her alan için hata anahtarı ya da `null` döndürür.
3. `showError(field, key)` hatayı alanın yanındaki `<span id="nameError">` içine yazar ve alana
   `aria-invalid="true"` ekler; alan `aria-describedby` ile bu mesaja bağlıdır.
4. Hata varsa ilk hatalı alana odaklanılır; yoksa form temizlenir, taslak silinir ve başarı mesajı
   gösterilir. Site statik olduğu için mesaj gönderilmez; sayfa bunu açıkça yazar.

## 7. İki dil (i18n)

- HTML'de Türkçe metin + anahtar: `<h1 data-i18n="countries.heading">Ülkeler</h1>`.
- `initShell` dili `?lang=en` parametresinden, kayıtlı tercihten ya da varsayılandan (Türkçe) seçer
  ve tüm `data-i18n` öğelerini çevirir.
- JavaScript'te metinler `t('quiz.progress', { current: 3, total: 10 })` ile alınır.
- Ülke adları veri dosyasında İngilizcedir; `Intl.DisplayNames` tarayıcının kendi sözlüğünden
  Türkçe adı verir ("DE" → "Almanya").

## 8. CSS

`css/style.css` yedi bölümdür: 1 değişkenler (`:root`, renkler ve kontrast oranları), 2 temel,
3 yerleşim, 4 bileşenler, 5 sayfalar, 6 yardımcılar, 7 duyarlılık ve tercihler.

- **Flexbox**: başlık çubuğu, menü, kart içleri. **Grid**: ülke kartları, ana sayfa üst bölümü,
  filtreler, dünya saatleri.
- **Kırılma noktaları**: 900 px (tablet) ve 600 px (telefon; menü düğmesi görünür, menü açılıp
  kapanır).
- **Karanlık mod**: `html.dark` seçicisi değişkenlerin değerlerini değiştirir; tüm renkler
  değişkenlerden geldiği için tek satırda tema değişir.
- `:hover` efektleri yalnızca fareli cihazlarda (`@media (hover: hover)`), `:focus-visible` ile
  klavye odağı her zaman görünür.

## 9. Testler

| Komut | Ne yapar |
|---|---|
| `npm test` | `tests/unit/`: saf mantık, adaptörler (sahte `fetch` ile), çeviriler, veri dosyası şeması, SEO etiketleri, README tablosu |
| `npm run test:e2e` | `tests/e2e/`: Playwright gerçek tarayıcıda sayfaları kullanır; dış servisler taklit edilir; axe ile erişilebilirlik denetimi |
| `npm run check` | lint + tip denetimi + tüm testler |

## 10. Sorulabilecek sorular ve kısa cevaplar

**Neden çerçeve/kütüphane yok?** Brief bunu yasaklıyor; site saf HTML, CSS ve JavaScript.
`package.json`'daki paketler yalnızca test ve lint araçlarıdır, sayfalara yüklenmez.

**`innerHTML` neden kullanılmıyor?** Kullanıcı girdisi veya API verisi HTML olarak yorumlanırsa
zararlı kod çalıştırılabilir (XSS). `textContent` metni her zaman düz metin olarak yazar. ESLint
kuralı `innerHTML` kullanımını engeller.

**Neden canlı REST Countries API yerine `data.json`?** API artık anahtar istiyor; anahtar herkese
açık depoya konamaz. Bu yüzden verinin bir kopyası yerel dosyada tutuluyor; canlı veriler için
anahtarsız API'ler (Open-Meteo, Dünya Bankası, Vikipedi) kullanılıyor.

**Dosyayı çift tıklayınca neden çalışmıyor?** Tarayıcılar `file://` ile açılan sayfalarda ES
modüllerini ve `fetch`'i güvenlik nedeniyle engeller. Site Live Server veya canlı adres üzerinden
açılmalıdır; dosyadan açılınca sayfa bunu açıklayan bir uyarı gösterir.

**Günün ülkesi nasıl herkes için aynı?** Tarih bir sayıya çevrilir (20261214) ve tohumlu rastgele
üretece verilir; aynı tohum her tarayıcıda aynı sonucu verir.

**Karanlık mod nasıl çalışıyor?** Düğme `document.documentElement.classList.toggle('dark')` çağırır;
CSS'te `html.dark` değişkenleri koyu renklerle değiştirir. Seçim localStorage'a kaydedilir ve
`theme-init.js` bir sonraki açılışta sayfa çizilmeden önce uygular.

**Arama neden "turkiye" yazınca "Türkiye"yi buluyor?** `foldText` aksanları ve Türkçe özel harfleri
sadeleştirir; hem aranan metin hem ülke adları aynı şekilde sadeleştirilip karşılaştırılır.

**Karşılaştırma sayfasındaki "yükleniyor" hatası neydi?** İki ülke hızlıca değiştirildiğinde geç gelen
yanıt eski seçime göre kontrol ediliyordu ve tablo hiç güncellenmiyordu. Artık yanıt geldiğinde o
anki seçime bakılıyor.

**Erişilebilirlik için ne yapıldı?** Anlamsal etiketler, anlamlı alt metinleri, klavyeyle tam
kullanım, "içeriğe geç" bağlantısı, odağı yöneten `<dialog>`, ölçülmüş renk kontrastı, ekran
okuyucu için durum mesajları ve animasyonu durdurma düğmesi; axe ile otomatik denetleniyor.
