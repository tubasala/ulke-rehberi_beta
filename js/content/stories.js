// Little-known facts shown on the home page, written in our own words from the listed sources.
// Country names come from Intl via `country` (ISO 3166-1 alpha-2); photos from the English
// Wikipedia articles in `wiki`.

/**
 * @typedef {object} StoryText
 * @property {string} title
 * @property {string} summary
 * @property {string[]} details
 */

/**
 * @typedef {object} Story
 * @property {string} country ISO 3166-1 alpha-2 code
 * @property {string[]} wiki English Wikipedia article titles for photos
 * @property {Array<[label: string, url: string]>} sources
 * @property {Record<'tr'|'en', StoryText>} text
 */

/** @type {Story[]} */
export const STORIES = [
  {
    country: 'VA',
    wiki: ['Vatican_City', "St._Peter's_Basilica"],
    sources: [
      ['Vatican News', 'https://vaticannews.va/en/vatican-city/news/2020-02/vatican-city-lateran-treaty-holy-see-pope.html'],
      ['Britannica', 'https://www.britannica.com/place/Vatican-City'],
      ['Guinness World Records', 'https://www.guinnessworldrecords.com/world-records/smallest-country']
    ],
    text: {
      tr: {
        title: "Roma'nın içindeki ülke",
        summary: 'Yaklaşık 0,44 km² yüzölçümüyle dünyanın en küçük bağımsız devleti.',
        details: [
          "Vatikan, tamamen İtalya'nın başkenti Roma'nın içinde yer alan bir şehir devleti. Sınırının uzunluğu yalnızca 3,2 km; alanı yaklaşık 61 futbol sahasına denk geliyor.",
          "Bağımsızlığı, Papalık ile İtalya arasında 11 Şubat 1929'da imzalanan Lateran Antlaşması ile tanındı. Egemenlik, Katolik Kilisesi'nin başı olarak seçilen papa tarafından kullanılıyor.",
          "Roma ve Castel Gandolfo'daki bazı binalar da Vatikan dışında olmalarına rağmen büyükelçilikler gibi ülke dışı hukuk statüsüne sahip. Nüfusu ise bin kişinin altında."
        ]
      },
      en: {
        title: 'The country inside Rome',
        summary: 'At about 0.44 km², the smallest independent state in the world.',
        details: [
          "Vatican City is a city-state entirely surrounded by Rome, Italy's capital. Its border is only 3.2 km long, and its area is roughly that of 61 football pitches.",
          'Its independence was recognised by the Lateran Treaty, signed by the Holy See and Italy on 11 February 1929. Sovereignty is exercised by the pope, elected head of the Catholic Church.',
          'Some buildings in Rome and Castel Gandolfo lie outside the Vatican yet enjoy extraterritorial status, much like embassies. Fewer than a thousand people live there.'
        ]
      }
    }
  },
  {
    country: 'NP',
    wiki: ['Flag_of_Nepal', 'Nepal'],
    sources: [
      ['CIA World Factbook', 'https://www.cia.gov/the-world-factbook/about/archives/2023/countries/nepal/flag'],
      ['Britannica', 'https://britannica.com/topic/flag-of-Nepal'],
      ['CNN Travel', 'https://edition.cnn.com/travel/nepal-flag-shape-explainer-history-intl-hnk']
    ],
    text: {
      tr: {
        title: 'Dörtgen olmayan tek ulusal bayrak',
        summary: 'İç içe geçmiş iki üçgen flamadan oluşan bayrak, dünyada dikdörtgen ya da kare olmayan tek ulusal bayrak.',
        details: [
          'Bayrak, iki ayrı flamanın üst üste konmasıyla oluşan çift flama biçimindedir. Kırmızı, ulusal çiçek olan ormangülünü ve cesareti; mavi kenarlık barış ve uyumu simgeler. Üstteki üçgende ay, alttakinde 12 ışınlı bir güneş bulunur.',
          "Bugünkü biçimi 16 Aralık 1962'de kabul edildi. Kralın isteğiyle bir matematikçi bayrağın ölçülerini belirledi ve bu kurallar anayasaya girdi. Üçgenlerin kökeni ise tarihçiler arasında bile tam net değil: kimine göre Himalayaları, kimine göre Hinduizm ve Budizm'i simgeliyor.",
          "Dikdörtgen bayrak biçimi Avrupa'dan yayıldı; Nepal yüzyıllardır kullandığı flama biçimini korudu. Olimpiyatlarda bayraklar standart oranda gösterilince Nepal'inki farklı durur, ama Uluslararası Olimpiyat Komitesi bayrağın kendi biçiminde kalmasına izin verdi."
        ]
      },
      en: {
        title: 'The only non-rectangular national flag',
        summary: 'Made of two stacked triangular pennants, it is the only national flag that is neither rectangular nor square.',
        details: [
          'The flag is a double pennant: two separate pennants placed one above the other. The crimson stands for the rhododendron, the national flower, and for bravery; the blue border for peace and harmony. The upper triangle bears a moon, the lower one a twelve-rayed sun.',
          "Its current form was adopted on 16 December 1962. At the king's request a mathematician set out its exact construction, and those rules were written into the constitution. Historians still disagree on what the triangles mean: some say the Himalayas, others Hinduism and Buddhism.",
          'The rectangular flag spread from Europe; Nepal kept the pennant shape it had used for centuries. At the Olympics, where flags are shown in a standard ratio, Nepal’s stands out, and the International Olympic Committee allows it to keep its own shape.'
        ]
      }
    }
  },
  {
    country: 'BO',
    wiki: ['Sucre', 'La_Paz'],
    sources: [
      ['Britannica: Bolivia', 'https://www.britannica.com/place/Bolivia'],
      ['Adventure Life', 'https://www.adventure-life.com/south-america/bolivia/articles/capital-of-bolivia-is-it-sucre-or-la-paz'],
      ['Wikipedia: Sucre', 'https://en.wikipedia.org/wiki/Sucre']
    ],
    text: {
      tr: {
        title: 'Bir ülke, iki başkent',
        summary: 'Anayasal başkent Sucre, hükümetin çalıştığı şehir ise La Paz.',
        details: [
          "Bolivya 1825'te bağımsız olunca başkent Sucre oldu ve Yüksek Mahkeme bugün de orada bulunuyor. 1898-1899 Federal Savaşı'ndan sonra yürütme ve yasama organları La Paz'a taşındı; ama anayasa değişmediği için resmî başkent Sucre olarak kaldı.",
          'La Paz bugün cumhurbaşkanlığı sarayına, parlamentoya ve yabancı büyükelçiliklere ev sahipliği yapıyor. Deniz seviyesinden yaklaşık 3.640 metre yükseklikte olduğu için dünyanın en yüksek hükümet merkezi olarak anılıyor.',
          "Sucre ise 1991'den beri UNESCO Dünya Mirası listesinde yer alan, sömürge dönemi yapılarıyla ünlü \"Beyaz Şehir\". Bağımsızlık bildirgesinin imzalandığı Özgürlük Evi de burada."
        ]
      },
      en: {
        title: 'One country, two capitals',
        summary: 'Sucre is the constitutional capital; La Paz is where the government works.',
        details: [
          'When Bolivia became independent in 1825, Sucre became its capital, and the Supreme Court still sits there. After the Federal War of 1898–1899 the executive and legislature moved to La Paz, but the constitution was not changed, so Sucre remained the official capital.',
          'La Paz is home to the presidential palace, the parliament and foreign embassies. At about 3,640 metres above sea level it is known as the highest seat of government in the world.',
          'Sucre, the "White City", has been a UNESCO World Heritage Site since 1991 for its colonial architecture. The House of Freedom, where the declaration of independence was signed, is there too.'
        ]
      }
    }
  },
  {
    country: 'MV',
    wiki: ['Maldives'],
    sources: [
      ['EBSCO Research Starters', 'https://www.ebsco.com/research-starters/environmental-sciences/maldives-ecosystems'],
      ['ESA', 'https://esa.int/ESA_Multimedia/Images/2020/07/Ari_Atoll_Maldives'],
      ['Wikipedia: Geography of the Maldives', 'https://en.wikipedia.org/wiki/Geography_of_the_Maldives']
    ],
    text: {
      tr: {
        title: 'Dünyanın en alçak ülkesi',
        summary: 'Ortalama yüksekliği yaklaşık 1,5 metre; topraklarının büyük kısmı deniz seviyesinden bir metre bile yüksek değil.',
        details: [
          "Maldivler, Hint Okyanusu'nda yaklaşık 298 km² kara alanıyla Asya'nın en küçük ülkesi. Hiç tepesi yok; en yüksek noktası birkaç metreyi geçmiyor ve topraklarının %80'inden fazlası deniz seviyesinden bir metreden alçak.",
          "Bu yüzden deniz seviyesinin yükselmesi ülkenin en büyük tehdidi. Bilim insanları 21. yüzyılda deniz seviyesinin yarım metre ile bir metre arasında yükselebileceğini tahmin ediyor. 2009'da cumhurbaşkanı ve bakanlar kurulu dikkat çekmek için su altında bir toplantı yaptı.",
          'Bazı araştırmacılar adaların ve mercan resiflerinin kısmen kendiliğinden yükselerek uyum sağlayabileceğini düşünüyor, ancak bu kesin değil; ısınan sular mercanları da tehdit ediyor.'
        ]
      },
      en: {
        title: 'The lowest country on Earth',
        summary: 'Its average elevation is about 1.5 metres; most of its land is less than a metre above sea level.',
        details: [
          'With about 298 km² of land in the Indian Ocean, the Maldives is the smallest country in Asia. It has no hills; its highest point is only a few metres high, and over 80% of its land lies less than a metre above sea level.',
          'Rising seas are therefore its greatest threat. Scientists expect sea level to rise by half a metre to a metre this century. In 2009 the president and cabinet held an underwater meeting to draw attention to it.',
          'Some researchers think the islands and coral reefs may partly adapt by building up naturally, but this is uncertain; warming water also threatens the corals.'
        ]
      }
    }
  },
  {
    country: 'BT',
    wiki: ['Bhutan', 'Paro_Taktsang'],
    sources: [
      ['World Economic Forum', 'https://www.weforum.org/stories/economic-growth/4-lessons-from-bhutan-on-the-pursuit-of-happiness-above-gdp/'],
      ['IMF working paper', 'https://www.imf.org/~/media/Files/Publications/WP/2019/wp1915.ashx'],
      ['Druk Asia', 'https://www.drukasia.com/blog/bhutan-fourth-king/']
    ],
    text: {
      tr: {
        title: 'Zenginliği mutlulukla ölçen ülke',
        summary: 'Butan, ilerlemeyi yalnızca gelirle değil "Gayri Safi Ulusal Mutluluk" ile de değerlendiriyor.',
        details: [
          "Kavram 1972'de, tahta yeni çıkan dördüncü kral Jigme Singye Wangchuck tarafından ortaya atıldı. Kral, mutluluğun gayri safi yurtiçi hasıladan daha önemli olduğunu söyledi.",
          'Mutluluk dört sütuna dayanır: sürdürülebilir ve adil sosyo-ekonomik kalkınma, çevrenin korunması, kültürün korunması ve geliştirilmesi, iyi yönetişim. Bu sütunlar dokuz alana ayrılır ve hükümet bu alanlara dayanan bir mutluluk endeksi kullanır.',
          "Aynı kral 2001'de anayasa hazırlama sürecini başlattı, 2006'da tahtı oğlu Jigme Khesar Namgyel Wangchuck'a bıraktı. Kavramın pratikte ölçülmesi ise tartışmalı ve kolay değil."
        ]
      },
      en: {
        title: 'The country that measures wealth in happiness',
        summary: 'Bhutan judges progress not only by income but by "Gross National Happiness".',
        details: [
          'The idea was put forward in 1972 by the newly crowned fourth king, Jigme Singye Wangchuck, who said happiness mattered more than gross domestic product.',
          'It rests on four pillars: sustainable and fair socio-economic development, environmental conservation, preservation and promotion of culture, and good governance. These are divided into nine domains, and the government uses a happiness index built on them.',
          'The same king started drafting a constitution in 2001 and handed the throne to his son, Jigme Khesar Namgyel Wangchuck, in 2006. Measuring the idea in practice remains difficult and debated.'
        ]
      }
    }
  }
];
