// Единый файл настроек сайта Perfo-hub.
// Все значения, помеченные TODO, — заглушки: замените их реальными данными и выполните `npm run build`.

export default {
  // TODO: проверьте адрес сайта (нужен для sitemap.xml, canonical и hreflang)
  siteUrl: 'https://www.perfo-hub.com.ua',
  brand: 'Perfo-hub',
  defaultLang: 'uk',
  langs: ['uk', 'ru', 'en'],
  langLabels: { uk: 'UA', ru: 'RU', en: 'EN' },
  htmlLang: { uk: 'uk', ru: 'ru', en: 'en' },
  ogLocale: { uk: 'uk_UA', ru: 'ru_RU', en: 'en_US' },

  // TODO: реальные контакты
  contacts: {
    email: 'info@example.com',
    phone: '+380000000000',
    phoneDisplay: '+38 (0XX) XXX-XX-XX',
    viber: '+380000000000',
    telegram: 'perfohub', // имя пользователя без @
    whatsapp: '380000000000', // номер без +
    address: {
      uk: 'м. Київ, вул. Назва, 1',
      ru: 'г. Киев, ул. Название, 1',
      en: 'Kyiv, Name St., 1',
    },
    // Запрос для карты Google (адрес). Ключ API не нужен.
    mapQuery: 'Київ, Україна',
  },

  // false — на страницах калькуляторов и цен показывается пометка «тарифы предварительные»
  pricesConfirmed: false,
  // true — в статьях базы знаний показывается пометка «материал на проверке»
  draftContent: true,
  // Отзывы: пока пусто — блок на сайте не выводится. Формат: { name, text }
  reviews: [],

  currency: {
    base: 'UAH',
    // TODO: курс — сколько гривен в 1 USD (обновляется вручную)
    usdRate: 41,
  },
  // Наценка за срочность, % (общая для всех услуг)
  urgencyPercent: 30,
  // Изготовление макета, грн (фиксированная сумма, наценка за срочность не применяется)
  maketPrice: 2000,

  services: ['perforation', 'stitching', 'embroidery', 'splitting'],

  // TODO: реальные тарифы. Все цены в грн.
  pricing: {
    perforation: {
      // грн за м²: [вид][материал]
      rate: {
        standard: { leather: 900, alcantara: 800 },
        figured: { leather: 1500, alcantara: 1300 },
        figured_stitch: { leather: 2000, alcantara: 1800 },
      },
      min: 1500,
    },
    stitching: {
      rate: { leather: 600, alcantara: 500 }, // грн за м²
      min: 1000,
    },
    embroidery: {
      // Заглушка: цена = стежки/1000 × per1000Stitches + площадь(см²) × perCm2
      per1000Stitches: { leather: 60, alcantara: 50 },
      perCm2: { leather: 2, alcantara: 1.5 },
      min: 500,
    },
    splitting: {
      rate: 300, // грн за м², только натуральная кожа
      min: 1000,
    },
  },

  form: {
    maxFiles: 3,
    maxFileMb: 5,
  },
};
