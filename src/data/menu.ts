export type Lang = 'ru' | 'en' | 'tr';

export type MenuCategory = 'all-kitchen' | 'ramen-lagman' | 'wok-kazan' | 'manti-guotie' | 'drinks';
export type DietFilter = 'all' | 'signature' | 'beef' | 'chicken' | 'spicy';

export interface LocalizedText {
  ru: string;
  en: string;
  tr: string;
}

export interface MenuItem {
  id: string;
  category: Exclude<MenuCategory, 'all-kitchen'>;
  originalName: string;
  name: LocalizedText;
  description: LocalizedText;
  price: number;
  weight?: LocalizedText;
  calories?: number;
  protein?: 'beef' | 'chicken';
  tags?: Array<'signature' | 'chef' | 'spicy'>;
  allergens?: LocalizedText[];
  image?: string;
  pairing?: LocalizedText;
  isDrink?: boolean;
  drinkGroup?: 'classic' | 'tea-juice' | 'water-mineral';
}

export const KITCHEN_ITEMS: MenuItem[] = [
  // RAMEN & LAGMAN (6)
  {
    id: 'beef-ramen',
    category: 'ramen-lagman',
    originalName: 'Dana Etli Ramen',
    name: {
      ru: 'Рамен с говядиной',
      en: 'Beef Ramen',
      tr: 'Dana Etli Ramen',
    },
    description: {
      ru: 'Отварная говядина (70 г), зелёный лук, свежая кинза, хрустящий редис и фирменный пряный бульон со специальным соусом.',
      en: 'Tender boiled beef (70 g), spring scallions, fresh cilantro, crisp radish, and our signature chili-infused broth & sauce.',
      tr: 'Haşlanmış dana eti (70 g), yeşil soğan, taze kişniş, turp ve özel soslu sıcak et suyu.',
    },
    price: 280,
    weight: { ru: '70 г мяса', en: '70 g beef', tr: '70 g et' },
    calories: 475,
    protein: 'beef',
    tags: ['signature'],
    allergens: [{ ru: 'Глютен (зерновые)', en: 'Gluten', tr: 'Gluten içeren tahıllar' }],
    image: './images/menu/beef-ramen.png',
    pairing: {
      ru: 'Минеральная вода Damla с лимоном — освежает после насыщенного пряного бульона.',
      en: 'Damla Lemon Mineral Soda — crisp palate cleanser alongside rich chili broth.',
      tr: 'Limonlu Damla Mineral Soda — baharatlı et suyunu ferahlatıcı bir dokunuşla dengeler.',
    },
  },
  {
    id: 'chicken-ramen',
    category: 'ramen-lagman',
    originalName: 'Tavuk Etli Ramen',
    name: {
      ru: 'Рамен с курицей',
      en: 'Chicken Ramen',
      tr: 'Tavuk Etli Ramen',
    },
    description: {
      ru: 'Нежная курица (50 г), ароматная кинза, зелёный лук и сбалансированный фирменный соус в горячем бульоне.',
      en: 'Tender chicken (50 g), aromatic fresh cilantro, green onion, and signature savory sauce in steaming broth.',
      tr: 'Tavuk eti (50 g), taze kişniş, yeşil soğan ve özel sos ile hazırlanan sıcak ramen.',
    },
    price: 250,
    weight: { ru: '50 г курицы', en: '50 g chicken', tr: '50 g tavuk' },
    protein: 'chicken',
    allergens: [{ ru: 'Глютен (зерновые)', en: 'Gluten', tr: 'Gluten içeren tahıllar' }],
    image: './images/menu/chicken-ramen.png',
    pairing: {
      ru: 'Fuse Tea Персик — мягкая фруктовая сладость к пряному бульону.',
      en: 'Fuse Tea Peach — subtle stone-fruit sweetness for the warm broth.',
      tr: 'Fuse Tea Şeftali — sıcak çorbayla yumuşak ve dengeli bir uyum.',
    },
  },
  {
    id: 'beef-lagman',
    category: 'ramen-lagman',
    originalName: 'Dana Kavurma Lagman',
    name: {
      ru: 'Жареный лагман с говядиной',
      en: 'Stir-Fried Beef Lagman',
      tr: 'Dana Kavurma Lagman',
    },
    description: {
      ru: 'Тянутая лапша на воке, обжаренная говядина (50 г), сладкий красный перец и свежий зелёный лук в насыщенной глазури.',
      en: 'Hand-pulled noodles wok-seared with tender beef (50 g), sweet red bell pepper, and green scallions in glossy sauce.',
      tr: 'Wokta mühürlenmiş dana eti (50 g), el açması erişte, kırmızı biber ve yeşil soğan.',
    },
    price: 330,
    weight: { ru: '50 г мяса', en: '50 g beef', tr: '50 g et' },
    protein: 'beef',
    tags: ['signature'],
    allergens: [{ ru: 'Глютен (зерновые)', en: 'Gluten', tr: 'Gluten içeren tahıllar' }],
    image: './images/menu/beef-lagman.png',
    pairing: {
      ru: 'Классическая Coca-Cola в стекле со льдом.',
      en: 'Chilled Coca-Cola in a glass bottle.',
      tr: 'Soğuk cam şişe Coca-Cola.',
    },
  },
  {
    id: 'chicken-lagman',
    category: 'ramen-lagman',
    originalName: 'Tavuk Kavurma Lagman',
    name: {
      ru: 'Жареный лагман с курицей',
      en: 'Stir-Fried Chicken Lagman',
      tr: 'Tavuk Kavurma Lagman',
    },
    description: {
      ru: 'Сочная курица (100 г), обжаренная на сильном огне с упругой лапшой, красным перцем и зелёным луком.',
      en: 'High-heat wok-tossed chicken (100 g), springy hand-pulled noodles, sweet red pepper, and scallions.',
      tr: 'Tavuk eti (100 g), erişte, kırmızı biber ve yeşil soğan ile wokta sotelenmiş lagman.',
    },
    price: 280,
    weight: { ru: '100 г курицы', en: '100 g chicken', tr: '100 g tavuk' },
    protein: 'chicken',
    allergens: [{ ru: 'Глютен (зерновые)', en: 'Gluten', tr: 'Gluten içeren tahıllar' }],
    image: './images/menu/chicken-lagman.png',
    pairing: {
      ru: 'Fuse Tea Манго-Ананас — тропический акцент к обжаренной лапше.',
      en: 'Fuse Tea Mango & Pineapple — bright tropical lift alongside wok noodles.',
      tr: 'Fuse Tea Mango Ananas — wok eriştesine tropikal bir ferahlık katar.',
    },
  },
  {
    id: 'chicken-rice-noodle',
    category: 'ramen-lagman',
    originalName: 'Tavuklu Pirinç Eriştesi',
    name: {
      ru: 'Рисовая лапша с курицей',
      en: 'Chicken Rice Noodles',
      tr: 'Tavuklu Pirinç Eriştesi',
    },
    description: {
      ru: 'Лёгкая шелковистая рисовая лапша с нежной курицей (100 г) и хрустящим ароматным сельдереем.',
      en: 'Delicate silky rice noodles wok-tossed with tender chicken (100 g) and crisp garden celery.',
      tr: 'Tavuk eti (100 g) ve taze kereviz ile hazırlanan hafif pirinç eriştesi.',
    },
    price: 320,
    weight: { ru: '100 г курицы', en: '100 g chicken', tr: '100 g tavuk' },
    protein: 'chicken',
    allergens: [{ ru: 'Сельдерей', en: 'Celery', tr: 'Kereviz ve kereviz ürünleri' }],
    image: './images/menu/chicken-rice-noodle.png',
    pairing: {
      ru: 'Премиальная вода Sultan или классическая содовая Damla.',
      en: 'Sultan Premium Water or classic Damla Mineral Soda.',
      tr: 'Sultan Premium Su veya klasik Damla Mineral Soda.',
    },
  },
  {
    id: 'rice-cake-chicken-noodle',
    category: 'ramen-lagman',
    originalName: 'Pirinç Kekli Tavuk Noodle',
    name: {
      ru: 'Лапша с курицей и рисовыми клёцками',
      en: 'Rice Cake Chicken Noodle',
      tr: 'Pirinç Kekli Tavuk Noodle',
    },
    description: {
      ru: 'Курица (100 г), упругие рисовые клёцки, хрустящий сельдерей и горячая лапша в насыщенном соусе.',
      en: 'Savory chicken (100 g), chewy rice cakes, crisp celery, and wok noodles in a rich house glaze.',
      tr: 'Tavuk eti (100 g), pirinç keki, kereviz ve noodle ile doyurucu wok tabağı.',
    },
    price: 330,
    weight: { ru: '100 г курицы', en: '100 g chicken', tr: '100 g tavuk' },
    protein: 'chicken',
    allergens: [{ ru: 'Сельдерей', en: 'Celery', tr: 'Kereviz ve kereviz ürünleri' }],
    image: './images/menu/rice-cake-chicken-noodle.png',
    pairing: {
      ru: 'Cappy Вишня — яркая кислинка оттеняет бархатную текстуру рисовых клёцок.',
      en: 'Cappy Sour Cherry — vibrant acidity balances the chewy rice cakes.',
      tr: 'Cappy Vişne — pirinç keklerinin dokusuna canlı bir ekşilik eşlik eder.',
    },
  },

  // WOK & KAZAN (5)
  {
    id: 'mor-et',
    category: 'wok-kazan',
    originalName: 'Mor Et (Ağaç Mantarlı Kavurma)',
    name: {
      ru: 'Мор Эт (Говядина с древесными грибами)',
      en: 'Wood-Ear Mushroom Beef (Mor Et)',
      tr: 'Mor Et (Ağaç Mantarlı Kavurma)',
    },
    description: {
      ru: 'Сочная говядина (100 г), бархатные чёрные древесные грибы (120 г), зелёный и красный сладкий перец, обжаренные на огне.',
      en: 'Seared tender beef (100 g), velvety black wood-ear mushrooms (120 g), green and red bell peppers wok-seared to perfection.',
      tr: 'Dana eti (100 g), ağaç mantarı (120 g), yeşil ve kırmızı biber ile yüksek ateşte kavurma.',
    },
    price: 500,
    weight: { ru: '100 г мяса · 120 г грибов', en: '100 g beef · 120 g mushroom', tr: '100 g et · 120 g mantar' },
    protein: 'beef',
    tags: ['chef'],
    image: './images/menu/mor-et.png',
    pairing: {
      ru: 'Damla Mineral Soda — чистый газированный вкус подчёркивает аромат грибов.',
      en: 'Damla Mineral Soda — sparkling clarity highlights the earthy wood-ear mushrooms.',
      tr: 'Damla Mineral Soda — ağaç mantarlarının derin aromasını öne çıkarır.',
    },
  },
  {
    id: 'kazan-kebab',
    category: 'wok-kazan',
    originalName: 'Kazan Kebab (Kimyonlu Et)',
    name: {
      ru: 'Казан-кебаб (Говядина с зирой)',
      en: 'Cumin Beef Kazan Kebab',
      tr: 'Kazan Kebab (Kimyonlu Et)',
    },
    description: {
      ru: 'Обжаренные кусочки отборной говядины (150 г) с ароматной зирой и карамелизированным репчатым луком.',
      en: 'Sizzling prime beef (150 g) perfumed with toasted cumin and sweet caramelized onions.',
      tr: 'Kimyonla harmanlanmış mühürlü dana eti (150 g) ve karamelize kuru soğan.',
    },
    price: 450,
    weight: { ru: '150 г мяса', en: '150 g beef', tr: '150 g et' },
    protein: 'beef',
    tags: ['chef'],
    image: './images/menu/kazan-kebab.png',
    pairing: {
      ru: 'Cappy Вишня или холодная минеральная вода с лимоном.',
      en: 'Cappy Sour Cherry or chilled Damla Lemon Mineral Soda.',
      tr: 'Cappy Vişne veya soğuk limonlu Damla Mineral Soda.',
    },
  },
  {
    id: 'peanut-chicken',
    category: 'wok-kazan',
    originalName: 'Fıstıklı Tavuk',
    name: {
      ru: 'Курица с арахисом',
      en: 'Roasted Peanut Chicken',
      tr: 'Fıstıklı Tavuk',
    },
    description: {
      ru: 'Нежная курица (150 г), жареный хрустящий арахис, зелёный и красный перец, свежий огурец в глянцевом вок-соусе.',
      en: 'Tender chicken (150 g), crunchy roasted peanuts, green and red bell peppers, and crisp cucumber in savory glaze.',
      tr: 'Tavuk eti (150 g), kavrulmuş yer fıstığı, yeşil biber, kırmızı biber ve salatalık.',
    },
    price: 270,
    weight: { ru: '150 г курицы', en: '150 g chicken', tr: '150 g tavuk' },
    protein: 'chicken',
    allergens: [{ ru: 'Арахис и продукты из него', en: 'Peanuts', tr: 'Yer fıstığı ve ürünleri' }],
    image: './images/menu/peanut-chicken.png',
    pairing: {
      ru: 'Fuse Tea Арбуз — освежающий контраст к обжаренному арахису.',
      en: 'Fuse Tea Watermelon — crisp refreshment against warm roasted peanuts.',
      tr: 'Fuse Tea Karpuz — kavrulmuş fıstığa ferah bir denge katar.',
    },
  },
  {
    id: 'green-pepper-chicken',
    category: 'wok-kazan',
    originalName: 'Yeşil Biberli Tavuk',
    name: {
      ru: 'Курица с зелёным перцем',
      en: 'Green Pepper Chicken',
      tr: 'Yeşil Biberli Tavuk',
    },
    description: {
      ru: 'Сочное куриное филе (150 г), быстро обжаренное с хрустящим зелёным перцем — чистый, яркий вкус классического вока.',
      en: 'Juicy chicken breast (150 g) flash-seared with crisp green peppers for a bright, balanced wok dish.',
      tr: 'Tavuk eti (150 g) ve taze yeşil biber ile klasik yüksek ateş sote.',
    },
    price: 250,
    weight: { ru: '150 г курицы', en: '150 g chicken', tr: '150 g tavuk' },
    protein: 'chicken',
    image: './images/menu/green-pepper-chicken.png',
    pairing: {
      ru: 'Sprite в стекле со льдом.',
      en: 'Sprite in a chilled glass bottle.',
      tr: 'Soğuk cam şişe Sprite.',
    },
  },
  {
    id: 'spicy-potato-chicken',
    category: 'wok-kazan',
    originalName: 'Acılı Patatesli Tavuk',
    name: {
      ru: 'Острая курица с картофелем',
      en: 'Spicy Potato Chicken',
      tr: 'Acılı Patatesli Tavuk',
    },
    description: {
      ru: 'Курица (150 г), золотистый картофель, зелёный перец, зелёный лук и пикантный острый красный перец.',
      en: 'Chicken (150 g), golden potatoes, green pepper, scallions, and fiery red chili.',
      tr: 'Tavuk eti (150 g), patates, yeşil biber, yeşil soğan ve acı kırmızı biber.',
    },
    price: 250,
    weight: { ru: '150 г курицы', en: '150 g chicken', tr: '150 g tavuk' },
    protein: 'chicken',
    tags: ['spicy'],
    image: './images/menu/spicy-potato-chicken.png',
    pairing: {
      ru: 'Fuse Tea Дыня-Клубника — мягко снимает остроту красного перца.',
      en: 'Fuse Tea Melon & Strawberry — gently cools the chili heat.',
      tr: 'Fuse Tea Kavun Çilek — acı kırmızı biberin ısısını yumuşatır.',
    },
  },

  // MANTI & GUOTIE (4)
  {
    id: 'beef-steamed-manti',
    category: 'manti-guotie',
    originalName: 'Etli Buhar Mantı',
    name: {
      ru: 'Манты на пару с говядиной',
      en: 'Steamed Beef Mantı',
      tr: 'Etli Buhar Mantı',
    },
    description: {
      ru: 'Тончайшее тесто ручной лепки на пару с сочной начинкой из говядины, курдючного жира и сладкого лука.',
      en: 'Delicate hand-pleated steamed dumplings filled with juicy beef, traditional lamb tail fat, and sweet onion.',
      tr: 'El açması buharda pişirilmiş dana eti, kuyruk yağı ve kuru soğanlı mantı.',
    },
    price: 450,
    protein: 'beef',
    tags: ['signature'],
    allergens: [{ ru: 'Глютен (зерновые)', en: 'Gluten', tr: 'Gluten içeren tahıllar' }],
    image: './images/menu/beef-steamed-manti.png',
    pairing: {
      ru: 'Капелькой фирменного чили-масла и стаканом ледяной воды Sultan.',
      en: 'Enjoy with our crimson chili oil and chilled Sultan Premium Water.',
      tr: 'Acı biber yağı ve soğuk Sultan Premium Su eşliğinde servis edilir.',
    },
  },
  {
    id: 'chicken-steamed-manti',
    category: 'manti-guotie',
    originalName: 'Tavuklu Buhar Mantı',
    name: {
      ru: 'Манты на пару с курицей',
      en: 'Steamed Chicken Mantı',
      tr: 'Tavuklu Buhar Mantı',
    },
    description: {
      ru: 'Воздушные манты на пару с нежным куриным фаршем, курдючным жиром и ароматным луком.',
      en: 'Feather-light steamed dumplings filled with tender chicken, tail fat, and caramelized onion notes.',
      tr: 'Buharda pişirilmiş tavuk eti, kuyruk yağı ve kuru soğanlı yumuşak mantı.',
    },
    price: 350,
    protein: 'chicken',
    allergens: [{ ru: 'Глютен (зерновые)', en: 'Gluten', tr: 'Gluten içeren tahıllar' }],
    image: './images/menu/chicken-steamed-manti.png',
    pairing: {
      ru: 'Damla с лимоном или Cappy Персик.',
      en: 'Damla Lemon Mineral Soda or Cappy Peach.',
      tr: 'Limonlu Damla Mineral Soda veya Cappy Şeftali.',
    },
  },
  {
    id: 'beef-guotie',
    category: 'manti-guotie',
    originalName: 'Etli Tava Mantı (Guotie)',
    name: {
      ru: 'Жареные манты с говядиной (Готэ)',
      en: 'Pan-Seared Beef Guotie',
      tr: 'Etli Tava Mantı (Guotie)',
    },
    description: {
      ru: 'Хрустящие золотистые дамплинги с ажурной корочкой, начинённые сочной говядиной, капустой и репчатым луком.',
      en: 'Crispy skillet-seared potstickers with a lacy golden crust, filled with seasoned beef, cabbage, and onion.',
      tr: 'Altı çıtır kızarmış tava mantı; dana eti, lahana ve kuru soğan dolgulu.',
    },
    price: 400,
    protein: 'beef',
    tags: ['signature'],
    allergens: [{ ru: 'Глютен (зерновые)', en: 'Gluten', tr: 'Gluten içeren tahıllar' }],
    image: './images/menu/beef-guotie.png',
    pairing: {
      ru: 'Coca-Cola Zero в стекле — идеальная пара к хрустящей корочке.',
      en: 'Chilled Coca-Cola Zero glass bottle — crisp pairing for golden potstickers.',
      tr: 'Soğuk cam şişe Coca-Cola Zero ile mükemmel uyum.',
    },
  },
  {
    id: 'chicken-guotie',
    category: 'manti-guotie',
    originalName: 'Tavuklu Tava Mantı (Guotie)',
    name: {
      ru: 'Жареные манты с курицей',
      en: 'Pan-Seared Chicken Guotie',
      tr: 'Tavuklu Tava Mantı (Guotie)',
    },
    description: {
      ru: 'Подрумяненные на сковороде манты с куриным фаршем (125 г), нежным картофелем и сладким репчатым луком.',
      en: 'Crisp pan-seared dumplings filled with minced chicken (125 g), tender potato, and sweet onion.',
      tr: 'Tavuk kıyması (125 g), patates ve kuru soğan dolgulu çıtır tava mantı.',
    },
    price: 320,
    weight: { ru: '125 г фарша', en: '125 g filling', tr: '125 g iç harç' },
    protein: 'chicken',
    allergens: [{ ru: 'Глютен (зерновые)', en: 'Gluten', tr: 'Gluten içeren tahıllar' }],
    image: './images/menu/chicken-guotie.png',
    pairing: {
      ru: 'Fanta в стекле или лимонная минеральная вода Damla.',
      en: 'Fanta glass bottle or Damla Lemon Mineral Soda.',
      tr: 'Cam şişe Fanta veya limonlu Damla Mineral Soda.',
    },
  },
];

export const DRINK_ITEMS: MenuItem[] = [
  // Classic glass bottles (90 ₺)
  {
    id: 'coca-cola',
    category: 'drinks',
    isDrink: true,
    drinkGroup: 'classic',
    originalName: 'Coca Cola Şişe',
    name: { ru: 'Coca-Cola (стекло)', en: 'Coca-Cola (Glass Bottle)', tr: 'Coca-Cola Şişe' },
    description: { ru: 'Охлаждённая классика в стеклянной бутылке', en: 'Chilled classic in glass bottle', tr: 'Soğuk cam şişe' },
    price: 90,
    image: './images/menu/coca-cola.png',
  },
  {
    id: 'coca-cola-zero',
    category: 'drinks',
    isDrink: true,
    drinkGroup: 'classic',
    originalName: 'Coca Cola Zero Şişe',
    name: { ru: 'Coca-Cola Zero (стекло)', en: 'Coca-Cola Zero (Glass Bottle)', tr: 'Coca-Cola Zero Şişe' },
    description: { ru: 'Без сахара, в стеклянной бутылке', en: 'Zero sugar, chilled glass bottle', tr: 'Şekersiz, soğuk cam şişe' },
    price: 90,
    image: './images/menu/coca-cola-zero.jpg',
  },
  {
    id: 'fanta',
    category: 'drinks',
    isDrink: true,
    drinkGroup: 'classic',
    originalName: 'Fanta Şişe',
    name: { ru: 'Fanta (стекло)', en: 'Fanta (Glass Bottle)', tr: 'Fanta Şişe' },
    description: { ru: 'Апельсиновый вкус, в стеклянной бутылке', en: 'Sparkling orange in glass bottle', tr: 'Portakal aromalı, cam şişe' },
    price: 90,
    image: './images/menu/fanta.png',
  },
  {
    id: 'sprite',
    category: 'drinks',
    isDrink: true,
    drinkGroup: 'classic',
    originalName: 'Sprite Şişe',
    name: { ru: 'Sprite (стекло)', en: 'Sprite (Glass Bottle)', tr: 'Sprite Şişe' },
    description: { ru: 'Лимон и лайм, в стеклянной бутылке', en: 'Lemon-lime in glass bottle', tr: 'Limon-misket limonu, cam şişe' },
    price: 90,
    image: './images/menu/sprite.jpg',
  },

  // Fuse Tea & Cappy (100 ₺)
  {
    id: 'fuse-mango',
    category: 'drinks',
    isDrink: true,
    drinkGroup: 'tea-juice',
    originalName: 'Fuse Tea Mango Ananas Kutu',
    name: { ru: 'Fuse Tea Манго-Ананас', en: 'Fuse Tea Mango & Pineapple', tr: 'Fuse Tea Mango Ananas Kutu' },
    description: { ru: 'Холодный чай, банка', en: 'Chilled iced tea, can', tr: 'Soğuk çay, kutu' },
    price: 100,
    image: './images/menu/fuse-mango.jpg',
  },
  {
    id: 'fuse-peach',
    category: 'drinks',
    isDrink: true,
    drinkGroup: 'tea-juice',
    originalName: 'Fuse Tea Şeftali Kutu',
    name: { ru: 'Fuse Tea Персик', en: 'Fuse Tea Peach', tr: 'Fuse Tea Şeftali Kutu' },
    description: { ru: 'Холодный чай, банка', en: 'Chilled iced tea, can', tr: 'Soğuk çay, kutu' },
    price: 100,
    image: './images/menu/fuse-peach.jpg',
  },
  {
    id: 'fuse-watermelon',
    category: 'drinks',
    isDrink: true,
    drinkGroup: 'tea-juice',
    originalName: 'Fuse Tea Karpuz Kutu',
    name: { ru: 'Fuse Tea Арбуз', en: 'Fuse Tea Watermelon', tr: 'Fuse Tea Karpuz Kutu' },
    description: { ru: 'Холодный чай, банка', en: 'Chilled iced tea, can', tr: 'Soğuk çay, kutu' },
    price: 100,
    image: './images/menu/fuse-watermelon.jpg',
  },
  {
    id: 'fuse-melon',
    category: 'drinks',
    isDrink: true,
    drinkGroup: 'tea-juice',
    originalName: 'Fuse Tea Kavun Çilek Kutu',
    name: { ru: 'Fuse Tea Дыня-Клубника', en: 'Fuse Tea Melon & Strawberry', tr: 'Fuse Tea Kavun Çilek Kutu' },
    description: { ru: 'Холодный чай, банка', en: 'Chilled iced tea, can', tr: 'Soğuk çay, kutu' },
    price: 100,
    image: './images/menu/fuse-melon.jpg',
  },
  {
    id: 'cappy-peach',
    category: 'drinks',
    isDrink: true,
    drinkGroup: 'tea-juice',
    originalName: 'Cappy Şeftali Kutu',
    name: { ru: 'Cappy Персик', en: 'Cappy Peach', tr: 'Cappy Şeftali Kutu' },
    description: { ru: 'Фруктовый нектар, банка', en: 'Fruit nectar, can', tr: 'Meyve nektarı, kutu' },
    price: 100,
    image: './images/menu/cappy-peach.webp',
  },
  {
    id: 'cappy-cherry',
    category: 'drinks',
    isDrink: true,
    drinkGroup: 'tea-juice',
    originalName: 'Cappy Vişne Kutu',
    name: { ru: 'Cappy Вишня', en: 'Cappy Sour Cherry', tr: 'Cappy Vişne Kutu' },
    description: { ru: 'Вишнёвый нектар, банка', en: 'Sour cherry nectar, can', tr: 'Vişne nektarı, kutu' },
    price: 100,
    image: './images/menu/cappy-cherry.jpg',
  },

  // Mineral water & Water (50 ₺)
  {
    id: 'damla-soda',
    category: 'drinks',
    isDrink: true,
    drinkGroup: 'water-mineral',
    originalName: 'Damla Mineral Soda Şişe',
    name: { ru: 'Damla Минеральная вода', en: 'Damla Mineral Soda', tr: 'Damla Mineral Soda Şişe' },
    description: { ru: 'Классическая газированная, стекло', en: 'Classic sparkling mineral water', tr: 'Sade maden suyu, cam şişe' },
    price: 50,
    image: './images/menu/damla-soda.webp',
  },
  {
    id: 'damla-lemon',
    category: 'drinks',
    isDrink: true,
    drinkGroup: 'water-mineral',
    originalName: 'Damla Mineral Soda Limonlu Şişe',
    name: { ru: 'Damla Минеральная с лимоном', en: 'Damla Lemon Mineral Soda', tr: 'Damla Limonlu Mineral Soda Şişe' },
    description: { ru: 'Свежий цитрусовый акцент, стекло', en: 'Sparkling mineral water with lemon', tr: 'Limonlu maden suyu, cam şişe' },
    price: 50,
    image: './images/menu/damla-lemon.webp',
  },
  {
    id: 'sultan-water',
    category: 'drinks',
    isDrink: true,
    drinkGroup: 'water-mineral',
    originalName: 'Sultan Premium Su',
    name: { ru: 'Sultan Premium Вода', en: 'Sultan Premium Water', tr: 'Sultan Premium Su' },
    description: { ru: 'Природная питьевая вода', en: 'Still natural spring water', tr: 'Doğal kaynak suyu' },
    price: 50,
    image: './images/menu/sultan-water.png',
  },
];

export const ALL_MENU_ITEMS: MenuItem[] = [...KITCHEN_ITEMS, ...DRINK_ITEMS];
