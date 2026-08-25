export type Category = 'tshirts' | 'hoodies' | 'shirts' | 'pants' | 'shorts' | 'caps' | 'accessories';

export type CollectionSlug = 'sun-gods' | 'royal-lines' | 'desert-nomad' | 'pharaohs-code';

export interface ProductColor {
  name: { ar: string; en: string };
  hex: string;
}

export interface Product {
  id: string;
  slug: string;
  name: { ar: string; en: string };
  category: Category;
  collection: CollectionSlug;
  price: number;
  oldPrice?: number;
  images: string[];
  colors: ProductColor[];
  sizes: string[];
  badge?: 'new' | 'bestSeller';
  stock: number;
  description: { ar: string; en: string };
  story: { ar: string; en: string };
  material: { ar: string; en: string };
  rating: number;
  reviewsCount: number;
  createdAt: string;
}

export interface Collection {
  slug: CollectionSlug;
  name: { ar: string; en: string };
  tagline: { ar: string; en: string };
  description: { ar: string; en: string };
  heroImage: string;
  inspiration: { ar: string; en: string };
}

export const collections: Collection[] = [
  {
    slug: 'sun-gods',
    name: { ar: 'آلهة الشمس', en: 'The Sun Gods' },
    tagline: { ar: 'من نور رع… يُولد الإرث', en: 'From the light of Ra, legacy is born' },
    description: {
      ar: 'مجموعة مستوحاة من الإله رع، قوة الشمس، رمزية الصقر، والضوء الذهبي للأفق المصري. كل قطعة تُحوّل القوة الأبدية للشمس إلى فن يمكن ارتداؤه.',
      en: 'A collection inspired by Ra, the sun god, solar power, falcon symbolism, and the golden light of the Egyptian horizon. Each piece channels the eternal power of the sun into wearable art.',
    },
    heroImage: 'https://b.top4top.io/p_3862fi94n0.jpg',
    inspiration: {
      ar: 'استوحينا هذه المجموعة من رع، إله الشمس، الذي كان يُعتقد أنه يبحر في قارب عبر السماء نهارًا، وفي العالم السفلي ليلًا. الصقر رمزه، والشمس قوته، والذهب لونه.',
      en: 'We drew inspiration from Ra, the sun god, who was believed to sail a boat across the sky by day and through the underworld by night. The falcon is his symbol, the sun his power, and gold his color.',
    },
  },
  {
    slug: 'royal-lines',
    name: { ar: 'الخطوط الملكية', en: 'Royal Lines' },
    tagline: { ar: 'هندسة الفراعنة… بروح الشارع', en: 'Pharaonic geometry, street spirit' },
    description: {
      ar: 'مجموعة تجمع بين دقة الهندسة المعمارية المصرية القديمة وخطوط الملابس المعاصرة. زخارف مستوحاة من المعابد، مطبوعة بتقنيات حديثة.',
      en: 'A collection that merges the precision of ancient Egyptian architecture with contemporary clothing lines. Temple-inspired motifs, printed with modern techniques.',
    },
    heroImage: 'https://c.top4top.io/p_3862mb1x01.jpg',
    inspiration: {
      ar: 'الخطوط الملكية مستوحاة من الأعمدة والزخارف الهندسية في معابد الكرنك والأقصر، حيث تتكرر الأنماط بدقة وإيقاع.',
      en: 'Royal Lines draws from the columns and geometric carvings of Karnak and Luxor temples, where patterns repeat with precision and rhythm.',
    },
  },
  {
    slug: 'desert-nomad',
    name: { ar: 'بدوي الصحراء', en: 'Desert Nomad' },
    tagline: { ar: 'روح الصحراء… حرية الشارع', en: 'Desert spirit, street freedom' },
    description: {
      ar: 'مجموعة بدرجات رملية وذهبية، مستوحاة من ألوان الصحراء المصرية وحياة البدو. خامات طبيعية وألوان دافئة.',
      en: 'A collection in sand and gold tones, inspired by the colors of the Egyptian desert and nomadic life. Natural fabrics and warm hues.',
    },
    heroImage: 'https://d.top4top.io/p_3862q51ot2.jpg',
    inspiration: {
      ar: 'بدوي الصحراء يحتفي بألوان الرمل والغروب، وبحرية الحركة التي تمنحها الصحراء الواسعة.',
      en: 'Desert Nomad celebrates the colors of sand and sunset, and the freedom of movement that the vast desert provides.',
    },
  },
  {
    slug: 'pharaohs-code',
    name: { ar: 'شفرة الفراعنة', en: 'Pharaohs Code' },
    tagline: { ar: 'رموز قديمة… لغة حديثة', en: 'Ancient symbols, modern language' },
    description: {
      ar: 'مجموعة تدمج الرموز الهيروغليفية والنصوص المصرية القديمة في تصاميم ستريت وير جريئة. كل قطعة تحمل رمزًا له معنى.',
      en: 'A collection that integrates hieroglyphic symbols and ancient Egyptian texts into bold streetwear designs. Every piece carries a symbol with meaning.',
    },
    heroImage: 'https://e.top4top.io/p_3862ujcy43.jpg',
    inspiration: {
      ar: 'شفرة الفراعنة تأخذك إلى عالم الكتابة الهيروغليفية، حيث كل رمز كان يحمل قوة ومعنى. حوّلناها إلى لغة بصرية معاصرة.',
      en: 'Pharaohs Code takes you into the world of hieroglyphic writing, where every symbol carried power and meaning. We transformed them into a contemporary visual language.',
    },
  },
];

const img = {
  tshirt1: 'https://b.top4top.io/p_3862fi94n0.jpg',
  tshirt2: 'https://c.top4top.io/p_3862mb1x01.jpg',
  tshirt3: 'https://d.top4top.io/p_3862q51ot2.jpg',
  hoodie1: 'https://e.top4top.io/p_3862ujcy43.jpg',
  hoodie2: 'https://f.top4top.io/p_3862gsddu4.jpg',
  pants1: 'https://g.top4top.io/p_3862e5eg55.jpg',
  pants2: 'https://h.top4top.io/p_3862tykph6.jpg',
  shorts1: 'https://b.top4top.io/p_3862fi94n0.jpg',
  shorts2: 'https://c.top4top.io/p_3862mb1x01.jpg',
  cap1: 'https://d.top4top.io/p_3862q51ot2.jpg',
  cap2: 'https://e.top4top.io/p_3862ujcy43.jpg',
  accessory1: 'https://f.top4top.io/p_3862gsddu4.jpg',
  accessory2: 'https://g.top4top.io/p_3862e5eg55.jpg',
  model1: 'https://b.top4top.io/p_3862fi94n0.jpg',
  model2: 'https://c.top4top.io/p_3862mb1x01.jpg',
  model3: 'https://d.top4top.io/p_3862q51ot2.jpg',
  model4: 'https://e.top4top.io/p_3862ujcy43.jpg',
  model5: 'https://f.top4top.io/p_3862gsddu4.jpg',
  editorial1: 'https://g.top4top.io/p_3862e5eg55.jpg',
  editorial2: 'https://h.top4top.io/p_3862tykph6.jpg',
};

const colors = {
  black: { name: { ar: 'أسود', en: 'Black' }, hex: '#090909' },
  charcoal: { name: { ar: 'فحمي', en: 'Charcoal' }, hex: '#171512' },
  gold: { name: { ar: 'ذهبي', en: 'Gold' }, hex: '#C89A45' },
  sand: { name: { ar: 'رملي', en: 'Sand' }, hex: '#D8C5A5' },
  ivory: { name: { ar: 'عاجي', en: 'Ivory' }, hex: '#F5EFE5' },
  silver: { name: { ar: 'فضي', en: 'Silver' }, hex: '#B9BAB8' },
};

const sizes = ['S', 'M', 'L', 'XL', 'XXL'];
const capSizes = ['One Size'];

export const products: Product[] = [
  {
    id: 'p1', slug: 'ra-oversized-tee-black',
    name: { ar: 'تيشيرت را أوفرسايز أسود', en: 'Ra Oversized Tee — Black' },
    category: 'tshirts', collection: 'sun-gods', price: 850,
    images: [img.tshirt1, img.model1], colors: [colors.black, colors.charcoal, colors.gold],
    sizes, badge: 'new', stock: 24,
    description: { ar: 'تيشيرت أوفرسايز بقصة مريحة وخامة قطنية ثقيلة. مطبوع عليه رمز الإله رع بتقنية عالية الجودة.', en: 'Oversized tee with a relaxed fit and heavy cotton fabric. Features a high-quality print of the Ra symbol.' },
    story: { ar: 'رمز رع على هذا التيشيرت يمثل الشمس وقوة النهار. اخترنا هذا الرمز لنذكر أن النور دائمًا ينتصر.', en: 'The Ra symbol on this tee represents the sun and the power of day. We chose this symbol to remind that light always prevails.' },
    material: { ar: '100% قطن عضوي، 240 جرام. غسيل بارد، تجفيف في الظل.', en: '100% organic cotton, 240gsm. Cold wash, shade dry.' },
    rating: 4.8, reviewsCount: 127, createdAt: '2026-07-20',
  },
  {
    id: 'p2', slug: 'pharaoh-print-tee-ivory',
    name: { ar: 'تيشيرت فرعون مطبوع عاجي', en: 'Pharaoh Print Tee — Ivory' },
    category: 'tshirts', collection: 'pharaohs-code', price: 780, oldPrice: 950,
    images: [img.tshirt2, img.model2], colors: [colors.ivory, colors.sand],
    sizes, badge: 'bestSeller', stock: 18,
    description: { ar: 'تيشيرت بلون عاجي مع طباعة هيروغليفية مميزة. خامة قطنية ناعمة ومريحة.', en: 'Ivory tee with distinctive hieroglyphic printing. Soft and comfortable cotton fabric.' },
    story: { ar: 'النقوش على هذا التيشيرت مستوحاة من نصوص الأهرام، أقدم نصوص دينية في التاريخ.', en: 'The inscriptions on this tee are inspired by the Pyramid Texts, the oldest religious texts in history.' },
    material: { ar: '100% قطن، 220 جرام. غسيل بارد.', en: '100% cotton, 220gsm. Cold wash.' },
    rating: 4.9, reviewsCount: 203, createdAt: '2026-07-15',
  },
  {
    id: 'p3', slug: 'horus-heavy-tee-gold',
    name: { ar: 'تيشيرت حورس ثقيل ذهبي', en: 'Horus Heavy Tee — Gold' },
    category: 'tshirts', collection: 'sun-gods', price: 920,
    images: [img.tshirt3, img.model3], colors: [colors.gold, colors.black],
    sizes, badge: 'new', stock: 12,
    description: { ar: 'تيشيرت ثقيل بلون ذهبي مع رمز حورس (الصقر). خامة فاخرة تدوم طويلاً.', en: 'Heavy tee in gold with the Horus (falcon) symbol. Premium durable fabric.' },
    story: { ar: 'حورس إله السماء، رمز الحماية والملك. صقر يحلق عاليًا ويرى كل شيء.', en: 'Horus, god of the sky, symbol of protection and kingship. A falcon that soars high and sees all.' },
    material: { ar: '100% قطن عضوي، 260 جرام.', en: '100% organic cotton, 260gsm.' },
    rating: 4.7, reviewsCount: 89, createdAt: '2026-07-22',
  },
  {
    id: 'p4', slug: 'temple-hoodie-charcoal',
    name: { ar: 'هودي المعبد فحمي', en: 'Temple Hoodie — Charcoal' },
    category: 'hoodies', collection: 'royal-lines', price: 1650,
    images: [img.hoodie1, img.model4], colors: [colors.charcoal, colors.black],
    sizes, badge: 'bestSeller', stock: 15,
    description: { ar: 'هودي ثقيل بقصة مريحة وطباعة مستوحاة من زخارف المعابد. خامة قطنية سميكة دافئة.', en: 'Heavy hoodie with relaxed fit and temple-inspired print. Thick warm cotton fabric.' },
    story: { ar: 'زخارف هذا الهودي مستوحاة من أعمدة معبد الكرنك، حيث تتكرر الأنماط بإيقاع مهيب.', en: 'The motifs on this hoodie are inspired by the columns of Karnak temple, where patterns repeat in majestic rhythm.' },
    material: { ar: '80% قطن، 20% بوليستر، 400 جرام. بطانة قطنية.', en: '80% cotton, 20% polyester, 400gsm. Cotton lining.' },
    rating: 4.9, reviewsCount: 156, createdAt: '2026-07-10',
  },
  {
    id: 'p5', slug: 'desert-nomad-hoodie-sand',
    name: { ar: 'هودي بدوي الصحراء رملي', en: 'Desert Nomad Hoodie — Sand' },
    category: 'hoodies', collection: 'desert-nomad', price: 1550,
    images: [img.hoodie2, img.model5], colors: [colors.sand, colors.ivory],
    sizes, stock: 8,
    description: { ar: 'هودي بلون رملي دافئ مستوحى من ألوان الصحراء. خامة ناعمة ومريحة للارتداء اليومي.', en: 'Hoodie in warm sand tone inspired by desert colors. Soft and comfortable for daily wear.' },
    story: { ar: 'لون هذا الهودي يحاكي لون رمال الصحراء المصرية عند الغروب، حيث يتحول كل شيء إلى ذهب.', en: 'The color of this hoodie mimics Egyptian desert sand at sunset, when everything turns to gold.' },
    material: { ar: '100% قطن، 350 جرام.', en: '100% cotton, 350gsm.' },
    rating: 4.6, reviewsCount: 72, createdAt: '2026-07-18',
  },
  {
    id: 'p6', slug: 'royal-cargo-pants-black',
    name: { ar: 'بنطلون كارجو ملكي أسود', en: 'Royal Cargo Pants — Black' },
    category: 'pants', collection: 'royal-lines', price: 1200,
    images: [img.pants1, img.model1], colors: [colors.black, colors.charcoal],
    sizes, badge: 'new', stock: 20,
    description: { ar: 'بنطلون كارجو بقصة عصرية وجيوب متعددة. خامة متينة ومريحة.', en: 'Cargo pants with modern fit and multiple pockets. Durable and comfortable fabric.' },
    story: { ar: 'تصميم هذا البنطلون مستوحى من خطوط الأعمدة المصرية التي تجمع بين القوة والأناقة.', en: 'The design of these pants is inspired by Egyptian column lines that combine strength and elegance.' },
    material: { ar: '98% قطن، 2% إيلاستين. غسيل بارد.', en: '98% cotton, 2% elastane. Cold wash.' },
    rating: 4.7, reviewsCount: 94, createdAt: '2026-07-19',
  },
  {
    id: 'p7', slug: 'desert-wide-leg-pants-sand',
    name: { ar: 'بنطلون واسع صحراوي رملي', en: 'Desert Wide-Leg Pants — Sand' },
    category: 'pants', collection: 'desert-nomad', price: 1100,
    images: [img.pants2, img.model2], colors: [colors.sand, colors.ivory],
    sizes, stock: 14,
    description: { ar: 'بنطلون بقصة واسعة مريحة بلون رملي. مثالي للإطلالات الكاجوال.', en: 'Wide-leg comfortable pants in sand color. Perfect for casual looks.' },
    story: { ar: 'القص الواسع مستوحى من حرية الحركة في الصحراء المفتوحة.', en: 'The wide cut is inspired by the freedom of movement in the open desert.' },
    material: { ar: '100% قطن كتان.', en: '100% cotton linen.' },
    rating: 4.5, reviewsCount: 61, createdAt: '2026-07-12',
  },
  {
    id: 'p8', slug: 'falcon-cargo-shorts-black',
    name: { ar: 'شورت كارجو الصقر أسود', en: 'Falcon Cargo Shorts — Black' },
    category: 'shorts', collection: 'sun-gods', price: 750,
    images: [img.shorts1, img.model3], colors: [colors.black, colors.charcoal],
    sizes, badge: 'bestSeller', stock: 22,
    description: { ar: 'شورت كارجو عملي بجيوب جانبية وقصة مريحة. مثالي للأجواء الحارة.', en: 'Practical cargo shorts with side pockets and comfortable fit. Perfect for warm weather.' },
    story: { ar: 'سميناها الصقر تيمنًا بحورس، رمز السرعة والقوة في الأساطير المصرية.', en: 'Named Falcon after Horus, the symbol of speed and power in Egyptian mythology.' },
    material: { ar: '100% قطن، 280 جرام.', en: '100% cotton, 280gsm.' },
    rating: 4.6, reviewsCount: 78, createdAt: '2026-07-16',
  },
  {
    id: 'p9', slug: 'papyrus-shorts-ivory',
    name: { ar: 'شورت البردي عاجي', en: 'Papyrus Shorts — Ivory' },
    category: 'shorts', collection: 'desert-nomad', price: 680,
    images: [img.shorts2, img.model4], colors: [colors.ivory, colors.sand],
    sizes, stock: 16,
    description: { ar: 'شورت بلون عاجي بقصة كلاسيكية. خامة قطنية خفيفة ومنعشة.', en: 'Ivory shorts with classic fit. Lightweight and breathable cotton fabric.' },
    story: { ar: 'لون العاجي مستوحى من لون ورق البردي الذي كان يستخدمه المصريون القدماء للكتابة.', en: 'The ivory color is inspired by papyrus paper used by ancient Egyptians for writing.' },
    material: { ar: '100% قطن، 240 جرام.', en: '100% cotton, 240gsm.' },
    rating: 4.4, reviewsCount: 45, createdAt: '2026-07-14',
  },
  {
    id: 'p10', slug: 'scarab-cap-black',
    name: { ar: 'كاب الجعران أسود', en: 'Scarab Cap — Black' },
    category: 'caps', collection: 'pharaohs-code', price: 450,
    images: [img.cap1, img.model5], colors: [colors.black, colors.charcoal],
    sizes: capSizes, badge: 'new', stock: 30,
    description: { ar: 'كاب بلون أسود مع تطريز الجعران المقدس. خامة قطنية مريحة.', en: 'Black cap with embroidered sacred scarab. Comfortable cotton fabric.' },
    story: { ar: 'الجعران كان رمزًا للحياة والبعث عند المصريين القدماء، يُطربز هنا بتفاصيل دقيقة.', en: 'The scarab was a symbol of life and rebirth in ancient Egypt, embroidered here with fine details.' },
    material: { ar: '100% قطن. تعديل خلفي.', en: '100% cotton. Back adjustable.' },
    rating: 4.8, reviewsCount: 112, createdAt: '2026-07-21',
  },
  {
    id: 'p11', slug: 'winged-sun-cap-gold',
    name: { ar: 'كاب الشمس المجنحة ذهبي', en: 'Winged Sun Cap — Gold' },
    category: 'caps', collection: 'sun-gods', price: 480,
    images: [img.cap2, img.model1], colors: [colors.gold, colors.black],
    sizes: capSizes, stock: 25,
    description: { ar: 'كاب بلون ذهبي مع شعار قرص الشمس المجنح. تصميم مميز يلفت الأنظار.', en: 'Gold cap with winged sun disk logo. Distinctive eye-catching design.' },
    story: { ar: 'قرص الشمس المجنح رمز للحماية والسلطة الملكية، يجمع بين قوة الشمس وحرية الأجنحة.', en: 'The winged sun disk symbolizes protection and royal power, combining the strength of the sun and freedom of wings.' },
    material: { ar: '100% قطن. تعديل خلفي.', en: '100% cotton. Back adjustable.' },
    rating: 4.7, reviewsCount: 67, createdAt: '2026-07-17',
  },
  {
    id: 'p12', slug: 'ankh-necklace-gold',
    name: { ar: 'قلادة عنخ ذهبية', en: 'Ankh Necklace — Gold' },
    category: 'accessories', collection: 'pharaohs-code', price: 650,
    images: [img.accessory1, img.accessory2], colors: [colors.gold],
    sizes: ['One Size'], badge: 'bestSeller', stock: 10,
    description: { ar: 'قلادة عنخ مطلية بالذهب. رمز الحياة الأبدي في الحضارة المصرية.', en: 'Gold-plated Ankh necklace. The eternal symbol of life in Egyptian civilization.' },
    story: { ar: 'عنخ رمز الحياة، كان يحمله الآلهة والملوك. اخترناه ليكون أقرب قطعة من قلبك.', en: 'The Ankh, symbol of life, was carried by gods and kings. We chose it to be the closest piece to your heart.' },
    material: { ar: 'ستانلس ستيل مطلٍ بالذهب. لا يتغير لونه.', en: 'Gold-plated stainless steel. Tarnish-free.' },
    rating: 4.9, reviewsCount: 189, createdAt: '2026-07-08',
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCategory(cat: Category): Product[] {
  return products.filter((p) => p.category === cat);
}

export function getProductsByCollection(slug: CollectionSlug): Product[] {
  return products.filter((p) => p.collection === slug);
}

export function getNewArrivals(): Product[] {
  return [...products].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export function getBestSellers(): Product[] {
  return products.filter((p) => p.badge === 'bestSeller').concat(products.slice(0, 4));
}

export function getFeatured(): Product[] {
  return products.filter((p) => p.badge === 'new' || p.badge === 'bestSeller').slice(0, 8);
}

export function getRelatedProducts(product: Product, count = 4): Product[] {
  return products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, count);
}

export function searchProducts(query: string): Product[] {
  const q = query.toLowerCase();
  return products.filter(
    (p) => p.name.en.toLowerCase().includes(q) || p.name.ar.includes(query) || p.description.en.toLowerCase().includes(q)
  );
}

export const categoryLabels: Record<Category, { ar: string; en: string }> = {
  tshirts: { ar: 'تيشيرتات', en: 'T-Shirts' },
  hoodies: { ar: 'هوديز', en: 'Hoodies' },
  shirts: { ar: 'قمصان', en: 'Shirts' },
  pants: { ar: 'بناطيل', en: 'Pants' },
  shorts: { ar: 'شورتات', en: 'Shorts' },
  caps: { ar: 'كاب', en: 'Caps' },
  accessories: { ar: 'إكسسوارات', en: 'Accessories' },
};

export const allSizes = ['S', 'M', 'L', 'XL', 'XXL', 'One Size'];

export const allColors: ProductColor[] = [
  colors.black, colors.charcoal, colors.gold, colors.sand, colors.ivory, colors.silver,
];

export const governorates = [
  'Cairo', 'Giza', 'Alexandria', 'Dakahlia', 'Red Sea', 'Beheira', 'Faiyum', 'Gharbiya',
  'Ismailia', 'Mansoura', 'Minya', 'Monufia', 'New Valley', 'North Sinai', 'Port Said',
  'Qalyubia', 'Qena', 'Sharqia', 'Sohag', 'South Sinai', 'Suez', 'Aswan', 'Asyut', 'Beni Suef',
  'Luxor', 'Kafr El Sheikh', 'Matrouh',
];

export const reviews = [
  { name: 'Ahmed M.', rating: 5, product: 'Ra Oversized Tee — Black', text: 'The quality exceeded my expectations. The print is sharp and the fabric is heavy and premium. Feels like wearing a piece of history.', verified: true },
  { name: 'Sara K.', rating: 5, product: 'Ankh Necklace — Gold', text: 'Beautiful craftsmanship. I get compliments every time I wear it. The Ankh symbol makes it so meaningful.', verified: true },
  { name: 'Omar A.', rating: 4, product: 'Temple Hoodie — Charcoal', text: 'Warm, comfortable, and the temple pattern is subtle yet striking. Perfect for winter. Runs slightly large.', verified: true },
  { name: 'Mona R.', rating: 5, product: 'Pharaoh Print Tee — Ivory', text: 'The hieroglyphic print is stunning. The ivory color is elegant and goes with everything. My favorite piece.', verified: true },
  { name: 'Youssef T.', rating: 5, product: 'Royal Cargo Pants — Black', text: 'Best cargo pants I own. The fit is perfect and the quality is unmatched. Worth every pound.', verified: true },
  { name: 'Habiba S.', rating: 4, product: 'Scarab Cap — Black', text: 'The embroidery is beautiful and detailed. Fits well and looks premium. Would buy again in other colors.', verified: true },
];
