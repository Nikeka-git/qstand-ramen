import type { Lang, MenuCategory, DietFilter } from './menu';

export const BRAND_LINKS = {
  instagramRamen: 'https://www.instagram.com/qstandramen',
  instagramCoffee: 'https://www.instagram.com/qstandcoffee',
  qrMenu: 'https://qrmenuapp.akinsoft.com.tr/URUFAQ/ramen-nuddle',
  googleMaps: 'https://www.google.com/maps/search/?api=1&query=Q+Stand+Coffee+Kestel+Alanya',
  wifiPassword: 'qstand2025',
  coordinates: '36.5126° N · 32.0672° E',
};

export interface SiteContent {
  nav: {
    story: string;
    menu: string;
    cafe: string;
    visit: string;
    reserve: string;
  };
  hero: {
    statusOpen: string;
    statusClosed: string;
    eyebrow: string;
    titleLine1: string;
    titleLine2: string;
    subtitle: string;
    ctaMenu: string;
    ctaReserve: string;
    metaKitchen: string;
    metaCafe: string;
    metaLocation: string;
    scrollHint: string;
  };
  story: {
    eyebrow: string;
    title: string;
    lead: string;
    body: string;
    floatingLabel: string;
    floatingValue: string;
    pillars: Array<{ num: string; title: string; text: string }>;
  };
  signatures: {
    eyebrow: string;
    title: string;
    subtitle: string;
    fromLabel: string;
    exploreLabel: string;
    items: Array<{
      id: string;
      category: MenuCategory;
      title: string;
      caption: string;
      price: string;
      image: string;
    }>;
  };
  menu: {
    eyebrow: string;
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    tabs: Record<MenuCategory, string>;
    filters: Record<DietFilter, string>;
    tags: {
      signature: string;
      chef: string;
      spicy: string;
    };
    drinkGroups: {
      classic: string;
      'tea-juice': string;
      'water-mineral': string;
    };
    emptyState: string;
    resetFilters: string;
    vatNote: string;
    qrLinkLabel: string;
    viewDish: string;
    kcalUnit: string;
    allergensLabel: string;
    pairingLabel: string;
    noteForReservation: string;
    addedToNote: string;
  };
  cafe: {
    eyebrow: string;
    title: string;
    subtitle: string;
    body: string;
    hoursLabel: string;
    hoursValue: string;
    highlightsTitle: string;
    highlights: string[];
    ctaInstagram: string;
    followersLabel: string;
    stats: Array<{ value: string; label: string }>;
  };
  visit: {
    eyebrow: string;
    title: string;
    addressLabel: string;
    addressLine1: string;
    addressLine2: string;
    landmark: string;
    hoursLabel: string;
    kitchenHours: string;
    cafeHours: string;
    wifiLabel: string;
    wifiSub: string;
    wifiCopy: string;
    wifiCopied: string;
    socialLabel: string;
    openMaps: string;
    reserveCta: string;
  };
  reservation: {
    eyebrow: string;
    title: string;
    subtitle: string;
    dateLabel: string;
    timeLabel: string;
    guestsLabel: string;
    guestSingular: string;
    guestPlural: string;
    zoneLabel: string;
    zones: Array<{ id: string; label: string; desc: string }>;
    notedDishesLabel: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    submitLabel: string;
    demoNote: string;
    confirmTitle: string;
    confirmSub: string;
    codeLabel: string;
    copyCode: string;
    copied: string;
    newBooking: string;
    close: string;
  };
  footer: {
    tagline: string;
    navTitle: string;
    socialTitle: string;
    rights: string;
    vatShort: string;
  };
}

export const SITE_CONTENT: Record<Lang, SiteContent> = {
  ru: {
    nav: {
      story: 'История',
      menu: 'Меню',
      cafe: 'Кофейня',
      visit: 'Визит',
      reserve: 'Бронь стола',
    },
    hero: {
      statusOpen: 'Кухня открыта · до 22:30',
      statusClosed: 'Кухня откроется в 12:00',
      eyebrow: 'Q Stand All Day Cafe · Первая кухня в Аланье',
      titleLine1: 'Огонь вока',
      titleLine2: 'и тишина спешелти-кофе',
      subtitle:
        'Ароматный рамен с чили-маслом, тянутый лагман, ручные манты и жареные готэ — в эстетике светлого дерева, травертина и вечернего свечного света у университета ALKÜ.',
      ctaMenu: 'Смотреть меню',
      ctaReserve: 'Забронировать стол',
      metaKitchen: 'Кухня · 12:00 – 22:30',
      metaCafe: 'Кофейня · 09:00 – 00:00',
      metaLocation: 'Кестель · Аланья',
      scrollHint: 'Листайте вниз',
    },
    story: {
      eyebrow: 'Два ритма · Одно пространство',
      title: 'Днём — светлый кофе. Вечером — горячий рамен.',
      lead: 'Известная спешелти-кофейня Q Stand открыла в Кестеле свою первую полноценную кухню.',
      body: 'Мы объединили эстетику минималистичного японского бистро и тёплое средиземноморское гостеприимство Аланьи. Утром здесь звучит эспрессо-машина и падают мягкие тени от дубовых реек на травертин. С полудня в зале раскрываются ароматы пряного бульона, зиры, обжаренного кунжута и хрустящих готэ.',
      floatingLabel: 'Открытие первой кухни',
      floatingValue: 'Kestel · ALKÜ',
      pillars: [
        {
          num: '01',
          title: 'Пряный бульон и тянутая лапша',
          text: 'Рамен с нежной говядиной, лагман на сильном огне и рисовая лапша, которые подаются горячими прямо из кухни.',
        },
        {
          num: '02',
          title: 'Ручные манты и хрустящие готэ',
          text: 'Два контраста текстуры: невесомые манты на пару и золотистые жареные готэ с ажурной корочкой и чили-маслом.',
        },
        {
          num: '03',
          title: 'Атмосфера для встреч и событий',
          text: 'Вечерняя посадка при свечах, живой свет, быстрый Wi-Fi и культурные вечера Dark Event в одном пространстве.',
        },
      ],
    },
    signatures: {
      eyebrow: 'Визитные позиции',
      title: 'Три грани нашей кухни',
      subtitle: 'Нажмите на категорию, чтобы перейти к её полному составу в меню.',
      fromLabel: 'от',
      exploreLabel: 'Открыть раздел',
      items: [
        {
          id: 'ramen-lagman',
          category: 'ramen-lagman',
          title: 'Рамен и Лагман',
          caption: 'Насыщенные бульоны, упругая лапша и яркие соусы вок',
          price: '250 ₺',
          image: './images/dish-lagman.jpg',
        },
        {
          id: 'manti-guotie',
          category: 'manti-guotie',
          title: 'Манты и Готэ',
          caption: 'Нежность пара и золотистый хруст чугунной сковороды',
          price: '320 ₺',
          image: './images/dish-manti.jpg',
        },
        {
          id: 'wok-kazan',
          category: 'wok-kazan',
          title: 'Вок и Казан',
          caption: 'Казан-кебаб с зирой и мор эт с древесными грибами',
          price: '250 ₺',
          image: './images/dish-kazan-kebab.jpg',
        },
      ],
    },
    menu: {
      eyebrow: 'Актуальное меню',
      title: 'Кухня и напитки',
      subtitle: 'Все цены указаны в турецких лирах (₺) с учётом НДС. Выберите блюдо, чтобы увидеть состав, аллергены и пару из напитков.',
      searchPlaceholder: 'Поиск по блюду или ингредиенту...',
      tabs: {
        'all-kitchen': 'Вся кухня',
        'ramen-lagman': 'Рамен и Лагман',
        'wok-kazan': 'Вок и Казан',
        'manti-guotie': 'Манты и Готэ',
        drinks: 'Напитки',
      },
      filters: {
        all: 'Все',
        signature: 'Хиты',
        beef: 'Говядина',
        chicken: 'Курица',
        spicy: 'Острое',
      },
      tags: {
        signature: 'Хит',
        chef: 'От шефа',
        spicy: 'Острое',
      },
      drinkGroups: {
        classic: 'Классика в стекле',
        'tea-juice': 'Холодный чай и соки',
        'water-mineral': 'Вода и минеральная вода',
      },
      emptyState: 'По вашему запросу ничего не найдено.',
      resetFilters: 'Сбросить фильтры',
      vatNote: 'Все цены включают НДС · Меню синхронизировано с официальным QR-меню Q Stand',
      qrLinkLabel: 'Открыть QR-меню AKINSOFT',
      viewDish: 'Подробнее',
      kcalUnit: 'ккал',
      allergensLabel: 'Аллергены',
      pairingLabel: 'Рекомендуемая пара',
      noteForReservation: 'Отметить к брони стола',
      addedToNote: 'Добавлено в заметку к брони',
    },
    cafe: {
      eyebrow: 'Старший бренд · @qstandcoffee',
      title: 'Q Stand All Day Cafe',
      subtitle: 'Кофейная культура и авторские десерты с 09:00 до полуночи.',
      body: 'Задолго до запуска кухни Q Stand стал любимой точкой притяжения в Аланье — с тёплой архитектурой, безупречным латте-артом, витриной десертов и живой атмосферой. После сытного рамена достаточно сделать шаг к стойке за баскским чизкейком и свежей обжаркой.',
      hoursLabel: 'Кофейня открыта ежедневно',
      hoursValue: '09:00 – 00:00',
      highlightsTitle: 'В нашем пространстве',
      highlights: ['Coffee', 'Desserts', 'Reels', 'Inside', 'Dark Event'],
      ctaInstagram: 'Instagram @qstandcoffee',
      followersLabel: 'подписчиков в Instagram',
      stats: [
        { value: '3 000+', label: 'подписчиков @qstandcoffee' },
        { value: '15', label: 'авторских блюд кухни' },
        { value: '15 ч', label: 'ежедневно с 09:00 до 00:00' },
      ],
    },
    visit: {
      eyebrow: 'Как нас найти',
      title: 'Ждём вас в Кестеле',
      addressLabel: 'Адрес',
      addressLine1: 'Kestel Mah., İsa Küçülmez Cad. No: 17/A',
      addressLine2: 'Alanya / Antalya, Turkey',
      landmark: 'В нескольких минутах от университета ALKÜ',
      hoursLabel: 'Часы работы',
      kitchenHours: 'Кухня Ramen & Noodles · 12:00 – 22:30',
      cafeHours: 'Кофейня All Day Cafe · 09:00 – 00:00',
      wifiLabel: 'Гостевой Wi-Fi',
      wifiSub: 'Скопируйте пароль для комфортной работы и отдыха',
      wifiCopy: 'Скопировать',
      wifiCopied: 'Скопировано',
      socialLabel: 'Мы в Instagram',
      openMaps: 'Открыть в Google Maps',
      reserveCta: 'Забронировать стол',
    },
    reservation: {
      eyebrow: 'Резерв стола',
      title: 'Ваш вечер в Q Stand',
      subtitle: 'Выберите дату, время и зону зала. Если вы отметили блюда из меню, мы прикрепим их к вашей заявке.',
      dateLabel: 'Дата',
      timeLabel: 'Время',
      guestsLabel: 'Гостей',
      guestSingular: 'гость',
      guestPlural: 'гостей',
      zoneLabel: 'Предпочитаемая зона',
      zones: [
        { id: 'candle', label: 'Столик при свечах', desc: 'Уютная вечерняя зона кухни' },
        { id: 'stone', label: 'Основной зал', desc: 'У стены из травертина и дубовых реек' },
        { id: 'lounge', label: 'Кофейный лаунж', desc: 'Рядом с баром и витриной десертов' },
      ],
      notedDishesLabel: 'Отмеченные блюда к столу',
      nameLabel: 'Ваше имя',
      namePlaceholder: 'Например, Малика',
      phoneLabel: 'Телефон / WhatsApp',
      phonePlaceholder: '+90 5XX XXX XX XX',
      submitLabel: 'Подтвердить заявку',
      demoNote: 'Заявка формируется локально (превью-версия сайта). Для мгновенного ответа напишите нам в @qstandramen.',
      confirmTitle: 'Заявка принята',
      confirmSub: 'Мы сохранили ваш номер брони — покажите его администратору или отправьте в директ @qstandramen.',
      codeLabel: 'Код брони',
      copyCode: 'Скопировать детали',
      copied: 'Детали скопированы',
      newBooking: 'Новая бронь',
      close: 'Закрыть',
    },
    footer: {
      tagline: 'Спешелти-кофе с рассвета, горячий рамен и ручные манты до позднего вечера.',
      navTitle: 'Навигация',
      socialTitle: 'Соцсети и QR-меню',
      rights: '© 2026 Q Stand Ramen & Noodles · Kestel, Alanya',
      vatShort: 'Цены указаны в ₺ с учётом НДС',
    },
  },
  en: {
    nav: {
      story: 'Story',
      menu: 'Menu',
      cafe: 'Coffee Bar',
      visit: 'Visit',
      reserve: 'Reserve',
    },
    hero: {
      statusOpen: 'Kitchen Open · until 22:30',
      statusClosed: 'Kitchen Opens at 12:00',
      eyebrow: 'Q Stand All Day Cafe · First Kitchen in Alanya',
      titleLine1: 'Fire of the wok',
      titleLine2: 'meets specialty coffee',
      subtitle:
        'Crimson chili-oil ramen, hand-pulled lagman, pleated steamed mantı and crisp skillet guotie — served amid fluted oak, warm travertine and candlelight near ALKÜ University.',
      ctaMenu: 'Explore Menu',
      ctaReserve: 'Reserve a Table',
      metaKitchen: 'Kitchen · 12:00 – 22:30',
      metaCafe: 'All Day Cafe · 09:00 – 00:00',
      metaLocation: 'Kestel · Alanya',
      scrollHint: 'Scroll to explore',
    },
    story: {
      eyebrow: 'Two Rhythms · One Space',
      title: 'Daylight coffee. Candlelit ramen.',
      lead: 'Alanya’s celebrated specialty coffee house unveils its very first signature kitchen in Kestel.',
      body: 'We brought together minimalist Japandi bistro architecture and the effortless warmth of the Turkish Mediterranean coast. Mornings belong to silky microfoam and sunlight striped through fluted oak; from noon onward, toasted cumin, slow-simmered broth, fresh cilantro, and golden potstickers take center stage.',
      floatingLabel: 'First Kitchen Concept',
      floatingValue: 'Kestel · ALKÜ',
      pillars: [
        {
          num: '01',
          title: 'Rich Broth & Hand-Pulled Noodles',
          text: 'Steaming beef and chicken ramen, glossy wok-seared lagman, and delicate rice noodles finished to order.',
        },
        {
          num: '02',
          title: 'Hand-Pleated Mantı & Guotie',
          text: 'Two studies in texture: feather-light steamed mantı and skillet-seared guotie with a lacy golden crust.',
        },
        {
          num: '03',
          title: 'Built for Slow Evenings',
          text: 'Warm ambient lighting, candlelight, complimentary guest Wi-Fi, and community nights like our Dark Event series.',
        },
      ],
    },
    signatures: {
      eyebrow: 'House Signatures',
      title: 'Three expressions of our kitchen',
      subtitle: 'Select any chapter to jump directly to its full listing below.',
      fromLabel: 'from',
      exploreLabel: 'View section',
      items: [
        {
          id: 'ramen-lagman',
          category: 'ramen-lagman',
          title: 'Ramen & Lagman',
          caption: 'Deep crimson broths, bouncy noodles & glossy wok glazes',
          price: '250 ₺',
          image: './images/dish-lagman.jpg',
        },
        {
          id: 'manti-guotie',
          category: 'manti-guotie',
          title: 'Mantı & Guotie',
          caption: 'Cloud-soft steamed dumplings & lacy golden potstickers',
          price: '320 ₺',
          image: './images/dish-manti.jpg',
        },
        {
          id: 'wok-kazan',
          category: 'wok-kazan',
          title: 'Wok & Kazan',
          caption: 'Cumin kazan kebab & wood-ear mushroom beef stir-fry',
          price: '250 ₺',
          image: './images/dish-kazan-kebab.jpg',
        },
      ],
    },
    menu: {
      eyebrow: 'Full Menu',
      title: 'Kitchen & Cold Drinks',
      subtitle: 'All prices in Turkish Lira (₺), VAT included. Tap any dish for full ingredients, allergens, and drink pairing.',
      searchPlaceholder: 'Search dish or ingredient...',
      tabs: {
        'all-kitchen': 'All Kitchen',
        'ramen-lagman': 'Ramen & Lagman',
        'wok-kazan': 'Wok & Kazan',
        'manti-guotie': 'Mantı & Guotie',
        drinks: 'Drinks',
      },
      filters: {
        all: 'All',
        signature: 'Signatures',
        beef: 'Beef',
        chicken: 'Chicken',
        spicy: 'Spicy',
      },
      tags: {
        signature: 'Signature',
        chef: 'Chef’s Pick',
        spicy: 'Spicy',
      },
      drinkGroups: {
        classic: 'Glass Bottle Classics',
        'tea-juice': 'Iced Tea & Fruit Nectars',
        'water-mineral': 'Water & Mineral Soda',
      },
      emptyState: 'No dishes match your search.',
      resetFilters: 'Reset filters',
      vatNote: 'All prices include VAT · Synchronized with the official Q Stand QR Menu',
      qrLinkLabel: 'Open AKINSOFT QR Menu',
      viewDish: 'Details',
      kcalUnit: 'kcal',
      allergensLabel: 'Allergens',
      pairingLabel: 'Suggested Pairing',
      noteForReservation: 'Add Note to Reservation',
      addedToNote: 'Saved to your table note',
    },
    cafe: {
      eyebrow: 'Sister House · @qstandcoffee',
      title: 'Q Stand All Day Cafe',
      subtitle: 'Specialty coffee and artisan desserts from 09:00 until midnight.',
      body: 'Long before the kitchen opened, Q Stand became a destination in Alanya for refined minimalism, velvet latte art, and an inviting dessert showcase. Stay after your ramen bowl for burnt Basque cheesecake and a fresh pour.',
      hoursLabel: 'All Day Cafe open daily',
      hoursValue: '09:00 – 00:00',
      highlightsTitle: 'Highlights',
      highlights: ['Coffee', 'Desserts', 'Reels', 'Inside', 'Dark Event'],
      ctaInstagram: 'Follow @qstandcoffee',
      followersLabel: 'Instagram followers',
      stats: [
        { value: '3,000+', label: 'followers on @qstandcoffee' },
        { value: '15', label: 'signature kitchen dishes' },
        { value: '15 h', label: 'open daily 09:00 – 00:00' },
      ],
    },
    visit: {
      eyebrow: 'Find Us',
      title: 'Visit us in Kestel',
      addressLabel: 'Address',
      addressLine1: 'Kestel Mah., İsa Küçülmez Cad. No: 17/A',
      addressLine2: 'Alanya / Antalya, Turkey',
      landmark: 'Steps from Alanya Alaaddin Keykubat University (ALKÜ)',
      hoursLabel: 'Opening Hours',
      kitchenHours: 'Ramen & Noodles Kitchen · 12:00 – 22:30',
      cafeHours: 'All Day Cafe · 09:00 – 00:00',
      wifiLabel: 'Guest Wi-Fi',
      wifiSub: 'Tap to copy the in-house guest password',
      wifiCopy: 'Copy',
      wifiCopied: 'Copied',
      socialLabel: 'Instagram',
      openMaps: 'Open in Google Maps',
      reserveCta: 'Reserve a Table',
    },
    reservation: {
      eyebrow: 'Table Request',
      title: 'Evening at Q Stand',
      subtitle: 'Choose your date, time, and seating ambiance. Any dishes you noted from the menu will accompany your request.',
      dateLabel: 'Date',
      timeLabel: 'Time',
      guestsLabel: 'Guests',
      guestSingular: 'guest',
      guestPlural: 'guests',
      zoneLabel: 'Preferred Seating',
      zones: [
        { id: 'candle', label: 'Candlelit Wood Table', desc: 'Intimate evening dining corner' },
        { id: 'stone', label: 'Main Stone Hall', desc: 'Along travertine & fluted oak wall' },
        { id: 'lounge', label: 'Coffee Lounge', desc: 'Near specialty espresso & dessert bar' },
      ],
      notedDishesLabel: 'Dishes noted for your table',
      nameLabel: 'Your Name',
      namePlaceholder: 'e.g., Malika',
      phoneLabel: 'Phone / WhatsApp',
      phonePlaceholder: '+90 5XX XXX XX XX',
      submitLabel: 'Confirm Request',
      demoNote: 'Requests are prepared locally in this preview site. For instant confirmation, message @qstandramen on Instagram.',
      confirmTitle: 'Request Ready',
      confirmSub: 'Save your confirmation code below or paste the summary directly into @qstandramen DM.',
      codeLabel: 'Reference Code',
      copyCode: 'Copy Details',
      copied: 'Details Copied',
      newBooking: 'New Request',
      close: 'Close',
    },
    footer: {
      tagline: 'Specialty coffee from morning light, steaming ramen and hand-pleated mantı until late.',
      navTitle: 'Navigation',
      socialTitle: 'Social & QR Menu',
      rights: '© 2026 Q Stand Ramen & Noodles · Kestel, Alanya',
      vatShort: 'Prices in ₺ incl. VAT',
    },
  },
  tr: {
    nav: {
      story: 'Hikâye',
      menu: 'Menü',
      cafe: 'Kahve Barı',
      visit: 'Ulaşım',
      reserve: 'Rezervasyon',
    },
    hero: {
      statusOpen: 'Mutfak Açık · 22:30’a kadar',
      statusClosed: 'Mutfak 12:00’de açılıyor',
      eyebrow: 'Q Stand All Day Cafe · Alanya’daki İlk Mutfak',
      titleLine1: 'Wok ateşi',
      titleLine2: 've nitelikli kahve kültürü',
      subtitle:
        'Kırmızı acı yağlı ramen, el açması lagman, buharda mantı ve çıtır tava guotie — ALKÜ yakınında traverten, oluklu meşe ve mum ışığı eşliğinde.',
      ctaMenu: 'Menüyü İncele',
      ctaReserve: 'Masa Ayırt',
      metaKitchen: 'Mutfak · 12:00 – 22:30',
      metaCafe: 'All Day Cafe · 09:00 – 00:00',
      metaLocation: 'Kestel · Alanya',
      scrollHint: 'Keşfetmek için kaydırın',
    },
    story: {
      eyebrow: 'İki Ritim · Tek Mekân',
      title: 'Gündüz kahve. Akşam sıcak ramen.',
      lead: 'Alanya’nın sevilen nitelikli kahve evi Q Stand, ilk imza mutfağını Kestel’de açtı.',
      body: 'Minimalist Japon bistro mimarisini Akdeniz’in sıcak misafirperverliğiyle buluşturduk. Sabahları oluklu meşe gölgeleri altında taze espresso ve tatlı vitrini; öğleden sonra ise kimyon, acı biber yağı, kişniş ve çıtır guotie kokuları mekâna hayat veriyor.',
      floatingLabel: 'İlk Mutfak Konsepti',
      floatingValue: 'Kestel · ALKÜ',
      pillars: [
        {
          num: '01',
          title: 'Yoğun Et Suyu ve Erişte',
          text: 'Dana ve tavuk etli sıcak ramen, wokta kavrulmuş lagman ve hafif pirinç eriştesi sipariş üzerine hazırlanır.',
        },
        {
          num: '02',
          title: 'El Açması Mantı ve Guotie',
          text: 'İki farklı doku: buharda yumuşacık mantı ve altı altın renginde çıtır tava mantı (guotie).',
        },
        {
          num: '03',
          title: 'Keyifli Akşamlar ve Etkinlikler',
          text: 'Mum ışığında akşam servisi, hızlı misafir Wi-Fi ve Dark Event buluşmalarıyla gün boyu yaşayan bir alan.',
        },
      ],
    },
    signatures: {
      eyebrow: 'İmza Seçkiler',
      title: 'Mutfağımızın üç karakteri',
      subtitle: 'Menüdeki ilgili bölümü görüntülemek için bir karta tıklayın.',
      fromLabel: 'başlayan',
      exploreLabel: 'Bölümü aç',
      items: [
        {
          id: 'ramen-lagman',
          category: 'ramen-lagman',
          title: 'Ramen & Lagman',
          caption: 'Sıcak et suları, el açması erişte ve wok sosları',
          price: '250 ₺',
          image: './images/dish-lagman.jpg',
        },
        {
          id: 'manti-guotie',
          category: 'manti-guotie',
          title: 'Mantı & Guotie',
          caption: 'Buharda yumuşak mantı ve çıtır tava guotie',
          price: '320 ₺',
          image: './images/dish-manti.jpg',
        },
        {
          id: 'wok-kazan',
          category: 'wok-kazan',
          title: 'Wok & Kazan',
          caption: 'Kimyonlu kazan kebab ve ağaç mantarlı mor et',
          price: '250 ₺',
          image: './images/dish-kazan-kebab.jpg',
        },
      ],
    },
    menu: {
      eyebrow: 'Güncel Menü',
      title: 'Mutfak & İçecekler',
      subtitle: 'Tüm fiyatlar Türk Lirası (₺) cinsinden olup KDV dahildir. İçerik ve alerjen detayları için yemeğe tıklayın.',
      searchPlaceholder: 'Yemek veya malzeme ara...',
      tabs: {
        'all-kitchen': 'Tüm Mutfak',
        'ramen-lagman': 'Ramen & Lagman',
        'wok-kazan': 'Wok & Kazan',
        'manti-guotie': 'Mantı & Guotie',
        drinks: 'İçecekler',
      },
      filters: {
        all: 'Tümü',
        signature: 'İmza',
        beef: 'Dana Eti',
        chicken: 'Tavuk',
        spicy: 'Acılı',
      },
      tags: {
        signature: 'İmza',
        chef: 'Şefin Seçimi',
        spicy: 'Acılı',
      },
      drinkGroups: {
        classic: 'Cam Şişe Klasikleri',
        'tea-juice': 'Soğuk Çay & Meyve Nektarı',
        'water-mineral': 'Su & Maden Suyu',
      },
      emptyState: 'Aramanıza uygun ürün bulunamadı.',
      resetFilters: 'Filtreleri sıfırla',
      vatNote: 'Fiyatlarımıza KDV dahildir · Resmi Q Stand QR Menüsü ile uyumludur',
      qrLinkLabel: 'AKINSOFT QR Menüyü Aç',
      viewDish: 'Detaylar',
      kcalUnit: 'kcal',
      allergensLabel: 'Alerjenler',
      pairingLabel: 'Önerilen Eşlikçi',
      noteForReservation: 'Rezervasyon Notuna Ekle',
      addedToNote: 'Masa notunuza eklendi',
    },
    cafe: {
      eyebrow: 'Ana Marka · @qstandcoffee',
      title: 'Q Stand All Day Cafe',
      subtitle: '09:00’dan gece yarısına kadar nitelikli kahve ve taze tatlılar.',
      body: 'Mutfak konseptimizden çok önce Q Stand, Alanya’da sıcak mimarisi, latte sanatı ve tatlı vitriniyle buluşma noktası oldu. Ramen sonrası San Sebastian cheesecake ve taze demlenmiş bir kahve için bara uğrayabilirsiniz.',
      hoursLabel: 'Kafe her gün açık',
      hoursValue: '09:00 – 00:00',
      highlightsTitle: 'Öne Çıkanlar',
      highlights: ['Coffee', 'Desserts', 'Reels', 'İnside', 'Dark Event'],
      ctaInstagram: '@qstandcoffee Instagram',
      followersLabel: 'Instagram takipçisi',
      stats: [
        { value: '3.000+', label: '@qstandcoffee takipçisi' },
        { value: '15', label: 'imza mutfak lezzeti' },
        { value: '15 saat', label: 'her gün 09:00 – 00:00' },
      ],
    },
    visit: {
      eyebrow: 'Ulaşım',
      title: 'Kestel’de sizi bekliyoruz',
      addressLabel: 'Adres',
      addressLine1: 'Kestel Mah., İsa Küçülmez Cad. No: 17/A',
      addressLine2: 'Alanya / Antalya, Türkiye',
      landmark: 'Alanya Alaaddin Keykubat Üniversitesi (ALKÜ) yakınında',
      hoursLabel: 'Çalışma Saatleri',
      kitchenHours: 'Ramen & Noodles Mutfak · 12:00 – 22:30',
      cafeHours: 'All Day Cafe · 09:00 – 00:00',
      wifiLabel: 'Misafir Wi-Fi',
      wifiSub: 'Şifreyi tek dokunuşla kopyalayın',
      wifiCopy: 'Kopyala',
      wifiCopied: 'Kopyalandı',
      socialLabel: 'Instagram',
      openMaps: 'Google Maps’te Aç',
      reserveCta: 'Masa Ayırt',
    },
    reservation: {
      eyebrow: 'Masa Talebi',
      title: 'Q Stand’de bir akşam',
      subtitle: 'Tarih, saat ve oturma alanı seçin. Menüden işaretlediğiniz yemekler talebinize otomatik eklenir.',
      dateLabel: 'Tarih',
      timeLabel: 'Saat',
      guestsLabel: 'Kişi',
      guestSingular: 'kişi',
      guestPlural: 'kişi',
      zoneLabel: 'Oturma Alanı',
      zones: [
        { id: 'candle', label: 'Mum Işığında Masa', desc: 'Akşam yemeği için sıcak köşe' },
        { id: 'stone', label: 'Ana Taş Salon', desc: 'Traverten ve oluklu meşe duvar boyunca' },
        { id: 'lounge', label: 'Kahve Lounge', desc: 'Espresso ve tatlı barına yakın' },
      ],
      notedDishesLabel: 'Not edilen yemekler',
      nameLabel: 'Adınız',
      namePlaceholder: 'Örn. Malika',
      phoneLabel: 'Telefon / WhatsApp',
      phonePlaceholder: '+90 5XX XXX XX XX',
      submitLabel: 'Talebi Onayla',
      demoNote: 'Bu önizleme sürümünde talep yerel olarak hazırlanır. Hızlı onay için @qstandramen üzerinden yazabilirsiniz.',
      confirmTitle: 'Talebiniz Hazır',
      confirmSub: 'Aşağıdaki kodu saklayabilir veya detayları @qstandramen DM’den iletebilirsiniz.',
      codeLabel: 'Referans Kodu',
      copyCode: 'Detayları Kopyala',
      copied: 'Kopyalandı',
      newBooking: 'Yeni Talep',
      close: 'Kapat',
    },
    footer: {
      tagline: 'Sabah nitelikli kahve, öğleden geceye sıcak ramen ve el açması mantı.',
      navTitle: 'Menü',
      socialTitle: 'Sosyal & QR Menü',
      rights: '© 2026 Q Stand Ramen & Noodles · Kestel, Alanya',
      vatShort: 'Fiyatlara KDV dahildir (₺)',
    },
  },
};
