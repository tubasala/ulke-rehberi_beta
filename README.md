# Dünya Rehberi

**Canlı site:** https://tubasala.github.io/ulke-rehberi/  *(Pages açıldıktan sonra kontrol et)*
**GitHub deposu:** https://github.com/tubasala/ulke-rehberi

## Amaç
REST Countries API ile ülkelerin bayrak, başkent, nüfus, dil ve para birimi bilgilerini gösteren; başkent hava durumunu Open-Meteo ile veren çok sayfalı bir ülke rehberi. (CEN303 Final Projesi)

## Sayfalar
- `index.html`: karşılama, dünya saatleri duvarı, günün ülkesi (başkent hava durumu), "az bilinenler" haber kartları (tıklayınca ayrıntı penceresi, kaynaklar ve Vikipedi fotoğrafları) ve her gün yenilenen "mutlaka görülmesi gereken 5 yer" listesi (20 yerlik havuzdan tarihe göre seçilir)
- `countries.html`: arama, kıta filtresi, nüfusa göre sıralama, detay penceresi
- `oyun.html`: 10 soruluk bayrak bilmece oyunu (en yüksek puan localStorage'da)
- `karsilastir.html`: iki ülkeyi yan yana karşılaştırma tablosu (nüfus, genç nüfus oranı, yaşam süresi, canlı yerel saat)
- `contact.html`: doğrulamalı iletişim formu

## Gereksinimlerin karşılandığı yerler
| Gereksinim | Dosya |
|---|---|
| Anlamsal etiketler, viewport, alt metni, ortak menü | tüm `.html` dosyaları |
| Doğrulama nitelikli form (required, type=email, minlength) | `contact.html` |
| Tek harici stil dosyası, `:root` değişkenleri | `css/style.css` (en üst) |
| Flexbox ve Grid | `css/style.css` (`.site-header`, `.grid`, `.layout`) |
| İki kırılma noktası (900px, 600px), mobil menü | `css/style.css` alt kısım, `js/common.js` |
| transition/animation, :hover, :focus | `css/style.css` (`.card`, `@keyframes pop`, `:focus-visible`) |
| Haber kartları, ayrıntı penceresi, Vikipedi fotoğrafları (fetch/async, yükleniyor ve hata durumu) ve 5 yer listesi | `js/news.js` |
| Canvas ile dönen dünya animasyonu ve 20 ülkenin dilinde "Selam!" sohbet balonları | `js/globe.js`, `js/globe-data.js` |
| addEventListener (click, input, change, submit, keydown) | `js/*.js` |
| createElement ile dinamik kart/liste | `js/countries.js` (`makeCard`) |
| Arama, filtre, sıralama | `js/countries.js` (`getVisible`) |
| classList (menü, karanlık mod) | `js/common.js` |
| fetch + async/await, yükleniyor ve hata durumu | `js/countries.js` (`fetchCountries`, `data.json`), `js/home.js` (Open-Meteo) |
| localStorage (tema tercihi, form taslağı, oyun en yüksek puanı) | `js/common.js`, `js/contact.js`, `js/oyun.js` |
| Günün ülkesi (tarihe göre rastgele seçim, animasyonlu bayrak, Open-Meteo hava durumu, detay penceresi) | `js/home.js`, `css/style.css` (`@keyframes flagIn`, `wave`) |
| Gezilecek yerler (data.json `visit` alanı + Vikipedi) | `js/common.js` (`buildVisitSection`), `js/countries.js`, `js/home.js` |
| Dünya saatleri (SVG analog saat, Intl.DateTimeFormat, setInterval) | `js/clocks.js` |
| Oyun mantığı ve karşılaştırma tablosu (createElement, textContent) | `js/oyun.js`, `js/karsilastir.js` |
| JS form doğrulaması, alan yanında hata, başarı mesajı | `js/contact.js` |
| Güvenli kodlama: yalnızca `textContent` | tüm `js/` dosyaları (innerHTML kullanılmadı) |

## Kullanılan API'ler (anahtarsız)
- Ülke verisi: REST Countries'in v3.1 verisi (kaynak: github.com/mledoze/countries) ve World Bank nüfus verisi (github.com/datasets/population) birleştirilerek hazırlanan `data.json`. REST Countries API'si anahtar zorunlu hale geldiği ve anahtar herkese açık depoya konamayacağı için canlı API yerine yerel dosya kullanıldı.
- Bayraklar: https://flagcdn.com
- Vikipedi REST servisi (anahtarsız, haber penceresindeki fotoğraflar için `media-list`): https://en.wikipedia.org/api/rest_v1/
- Dünya Bankası API'si (anahtarsız): yaşam süresi (`SP.DYN.LE00.IN`) ve 0-14 yaş nüfus oranı (`SP.POP.0014.TO.ZS`): https://api.worldbank.org
- Vikipedi (tr) arama servisi (anahtarsız): gezilecek yerlerin kısa bilgisi ve fotoğrafı için
- Open-Meteo (hava durumu ve başkent koordinatı için geocoding): https://open-meteo.com

## Haber içerikleri
Az bilinen bilgiler; Britannica, CIA World Factbook, CNN, Vatican News, EBSCO, ESA, World Economic Forum, IMF gibi kaynaklardan okunup kendi cümlelerimizle özetlendi. Her haberin kaynakları ayrıntı penceresinde bağlantı olarak verilmiştir. Fotoğraflar Vikipedi / Wikimedia Commons'tan (kendi lisanslarıyla) çekilir.

## Yapay zekâ beyanı
Projenin kod iskeleti Claude (Anthropic) ile oluşturuldu. Kodu inceledim, çalıştırıp test ettim; [buraya kendi yaptığın değişiklikleri yaz].

## Ekran görüntüleri
`img/` klasörüne telefon ve masaüstü görünümlerini ekle.

## Yerelde çalıştırma
`data.json` fetch ile okunduğu için çift tıklamak yerine VS Code Live Server ile `index.html` dosyasını aç.
