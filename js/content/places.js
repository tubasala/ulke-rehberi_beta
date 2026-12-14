// Pool of must-see places; five are picked per day (core/daily.js pickDailyItems).

/**
 * @typedef {object} Place
 * @property {string[]} countries ISO 3166-1 alpha-2 codes (some places span a border)
 * @property {Record<'tr'|'en', { name: string, text: string }>} text
 */

/** @type {Place[]} */
export const PLACES = [
  { countries: ['PE'], text: { tr: { name: 'Machu Picchu', text: "İnka İmparatorluğu döneminde Andlar'ın yüksek bir sırtında kurulmuş taş şehir." }, en: { name: 'Machu Picchu', text: 'A stone city built by the Inca on a high ridge of the Andes.' } } },
  { countries: ['JO'], text: { tr: { name: 'Petra', text: 'Nebatilerin kayalara oyduğu antik şehir; en ünlü yapısı Hazine (El-Hazne).' }, en: { name: 'Petra', text: 'An ancient city carved into rock by the Nabataeans; its best-known monument is the Treasury (Al-Khazneh).' } } },
  { countries: ['KH'], text: { tr: { name: 'Angkor Wat', text: '12. yüzyılda inşa edilen, dünyanın en büyük dinî yapılarından biri.' }, en: { name: 'Angkor Wat', text: 'Built in the 12th century, one of the largest religious monuments in the world.' } } },
  { countries: ['TR'], text: { tr: { name: 'Kapadokya', text: 'Peribacaları, vadileri ve yeraltı şehirleriyle tanınan bölge.' }, en: { name: 'Cappadocia', text: 'A region known for its fairy chimneys, valleys and underground cities.' } } },
  { countries: ['VN'], text: { tr: { name: 'Ha Long Körfezi', text: 'Denizden yükselen binlerce kireçtaşı adasıyla UNESCO Dünya Mirası alanı.' }, en: { name: 'Ha Long Bay', text: 'A UNESCO World Heritage Site with thousands of limestone islands rising from the sea.' } } },
  { countries: ['AU'], text: { tr: { name: 'Büyük Set Resifi', text: 'Yaklaşık 2.300 km boyunca uzanan, dünyanın en büyük mercan resif sistemi.' }, en: { name: 'Great Barrier Reef', text: 'The largest coral reef system in the world, stretching for about 2,300 km.' } } },
  { countries: ['JP'], text: { tr: { name: 'Fuji Dağı', text: "3.776 metreyle Japonya'nın en yüksek dağı; simetrik konisiyle ülkenin simgesi." }, en: { name: 'Mount Fuji', text: "At 3,776 metres Japan's highest mountain; its symmetrical cone is a national symbol." } } },
  { countries: ['GR'], text: { tr: { name: 'Santorini', text: 'Volkanik bir kalderanın kıyısına kurulmuş, beyaz evleriyle ünlü ada.' }, en: { name: 'Santorini', text: 'An island on the rim of a volcanic caldera, famous for its white houses.' } } },
  { countries: ['CL'], text: { tr: { name: 'Torres del Paine', text: "Granit kuleleri, buzulları ve gölleriyle Patagonya'nın en ünlü milli parkı." }, en: { name: 'Torres del Paine', text: "Patagonia's best-known national park, with granite towers, glaciers and lakes." } } },
  { countries: ['US'], text: { tr: { name: 'Büyük Kanyon', text: "Colorado Nehri'nin milyonlarca yılda oyduğu, yaklaşık 446 km uzunluğunda kanyon." }, en: { name: 'Grand Canyon', text: 'A canyon about 446 km long, carved by the Colorado River over millions of years.' } } },
  { countries: ['IN'], text: { tr: { name: 'Taç Mahal', text: "Ağra'da, Babür İmparatoru Şah Cihan'ın eşi için yaptırdığı beyaz mermer türbe." }, en: { name: 'Taj Mahal', text: 'A white marble mausoleum in Agra, built by Mughal emperor Shah Jahan for his wife.' } } },
  { countries: ['CN'], text: { tr: { name: 'Çin Seddi', text: 'Yüzyıllar boyunca farklı hanedanlarca inşa edilen, binlerce kilometrelik savunma yapıları.' }, en: { name: 'Great Wall of China', text: 'Thousands of kilometres of fortifications built by successive dynasties over centuries.' } } },
  { countries: ['IT'], text: { tr: { name: 'Kolezyum', text: 'Roma döneminden kalan, gladyatör gösterilerine ev sahipliği yapmış dev amfi tiyatro.' }, en: { name: 'Colosseum', text: 'A vast Roman amphitheatre that once hosted gladiator games.' } } },
  { countries: ['TR'], text: { tr: { name: 'Pamukkale', text: 'Sıcak suların oluşturduğu beyaz travertenler ve antik Hierapolis kenti.' }, en: { name: 'Pamukkale', text: 'White travertine terraces formed by hot springs, next to the ancient city of Hierapolis.' } } },
  { countries: ['ZM', 'ZW'], text: { tr: { name: 'Victoria Şelalesi', text: 'Zambezi Nehri üzerindeki, yerel adı "gürleyen duman" olan dev şelale.' }, en: { name: 'Victoria Falls', text: 'A huge waterfall on the Zambezi River, locally called "the smoke that thunders".' } } },
  { countries: ['TZ'], text: { tr: { name: 'Serengeti', text: 'Yıllık büyük gnu göçüyle ünlü geniş savan ekosistemi.' }, en: { name: 'Serengeti', text: 'A vast savanna ecosystem famous for the great annual wildebeest migration.' } } },
  { countries: ['MX'], text: { tr: { name: 'Chichén Itzá', text: 'Maya uygarlığının El Castillo piramidiyle tanınan antik şehri.' }, en: { name: 'Chichén Itzá', text: 'An ancient Maya city known for the El Castillo pyramid.' } } },
  { countries: ['NO'], text: { tr: { name: 'Geirangerfjord', text: 'Dik kayalıklar arasına uzanan derin deniz kolu; UNESCO Dünya Mirası alanı.' }, en: { name: 'Geirangerfjord', text: 'A deep fjord between steep cliffs; a UNESCO World Heritage Site.' } } },
  { countries: ['BO'], text: { tr: { name: 'Salar de Uyuni', text: 'Dünyanın en büyük tuz düzlüğü; yağmurdan sonra gökyüzünü yansıtan ayna etkisiyle ünlü.' }, en: { name: 'Salar de Uyuni', text: 'The largest salt flat in the world, famous for mirroring the sky after rain.' } } },
  { countries: ['TR'], text: { tr: { name: 'Ayasofya', text: "İstanbul'da 6. yüzyılda yapılan, devasa kubbesiyle mimarlık tarihinin başyapıtlarından." }, en: { name: 'Hagia Sophia', text: 'Built in Istanbul in the 6th century, a masterpiece of architecture with its huge dome.' } } }
];
