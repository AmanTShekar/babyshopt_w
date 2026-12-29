export type CategoryTone = "default" | "blush" | "butter";
export type PlaceholderMotif =
  | "blanket"
  | "cap"
  | "muslin"
  | "cloud"
  | "romper"
  | "towel"
  | "booties"
  | "gift";
export type AgeGroupId = "0-3" | "3-6" | "6-12" | "12-24";
export type CategorySlug = "sleep" | "wear" | "swaddles" | "bath" | "gifts";

export interface ProductImage {
  /** Local studio image path under /public/products/. Undefined falls back to labelled placeholder. */
  src?: string;
  alt: string;
  label: string;
  motif: PlaceholderMotif;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: CategorySlug;
  categoryLabel: string;
  categoryTone: CategoryTone;
  price: number;
  ageGroup: AgeGroupId;
  ageLabel: string;
  shortDescription: string;
  material: string;
  care: string;
  deliveryNote: string;
  /** Real stock count when connected to inventory; null avoids invented urgency. */
  stockCount: number | null;
  stockNote: string | null;
  isNew: boolean;
  isFeatured: boolean;
  images: ProductImage[];
}

export interface CategoryInfo {
  slug: CategorySlug;
  name: string;
  shortName: string;
  description: string;
  tone: CategoryTone;
  motif: PlaceholderMotif;
  imageSrc: string;
  imageAlt: string;
}

export const ageGroups: Array<{ id: AgeGroupId; label: string; short: string }> = [
  { id: "0-3", label: "0–3 months", short: "0–3m" },
  { id: "3-6", label: "3–6 months", short: "3–6m" },
  { id: "6-12", label: "6–12 months", short: "6–12m" },
  { id: "12-24", label: "12–24 months", short: "12–24m" },
];

export const categories: CategoryInfo[] = [
  {
    slug: "sleep",
    name: "Sleep & Blankets",
    shortName: "Sleep",
    description: "Soft layers for naps and calm nights. Details pending real catalog confirmation.",
    tone: "default",
    motif: "blanket",
    imageSrc: "/products/hero-blanket.jpg",
    imageAlt: "Folded dusty periwinkle and cream knitted baby blanket with wooden ring",
  },
  {
    slug: "wear",
    name: "Soft Wear",
    shortName: "Soft wear",
    description: "Everyday caps, booties, and gentle clothing basics. Sample selection.",
    tone: "blush",
    motif: "romper",
    imageSrc: "/products/ribbed-romper.jpg",
    imageAlt: "Muted blush ribbed cotton baby romper laid flat on linen",
  },
  {
    slug: "swaddles",
    name: "Swaddles & Muslins",
    shortName: "Swaddles",
    description: "Light wraps for everyday holding, shading, and burp duty. Sample selection.",
    tone: "butter",
    motif: "muslin",
    imageSrc: "/products/muslin-wrap.jpg",
    imageAlt: "Folded ivory and butter cream double-gauze cotton muslin wraps",
  },
  {
    slug: "bath",
    name: "Bath & Towels",
    shortName: "Bath",
    description: "Warm drying towels and washcloths for evening routines. Sample selection.",
    tone: "default",
    motif: "towel",
    imageSrc: "/products/hooded-towel.jpg",
    imageAlt: "Soft ivory hooded baby bath towel with pale periwinkle piping",
  },
  {
    slug: "gifts",
    name: "Gift Sets",
    shortName: "Gifts",
    description: "Paired essentials wrapped simply for welcoming a new baby. Sample selection.",
    tone: "blush",
    motif: "gift",
    imageSrc: "/products/gift-set.jpg",
    imageAlt: "Newborn welcome gift pouch with knit blanket, muslin, and blush cap tied with a periwinkle bow",
  },
];

function buildImages(
  primarySrc: string,
  secondarySrc: string,
  baseAlt: string,
  main: PlaceholderMotif,
  altMotif: PlaceholderMotif,
): ProductImage[] {
  return [
    { src: primarySrc, alt: `${baseAlt}, front studio view`, label: "Studio view", motif: main },
    { src: secondarySrc, alt: `${baseAlt}, companion detail view`, label: "Detail view", motif: altMotif },
    { src: "/products/muslin-wrap.jpg", alt: `${baseAlt}, folded fabric pairing`, label: "Fabric pairing", motif: "cloud" },
    { src: "/products/gift-set.jpg", alt: `${baseAlt}, gift pouch pairing`, label: "Gift pairing", motif: "gift" },
  ];
}

/**
 * Typed catalog powered by cohesive original studio imagery in public/products/.
 * No invented reviews, ratings, safety certificates, or fake stock urgency.
 * Confirm real names, prices, materials, care instructions, and age tags before launch.
 */
export const products: Product[] = [
  {
    id: "ln-001",
    slug: "soft-cotton-blanket",
    name: "Soft cotton blanket",
    category: "sleep",
    categoryLabel: "Sleep & Blankets",
    categoryTone: "default",
    price: 1290,
    ageGroup: "0-3",
    ageLabel: "0–3 months (confirm)",
    shortDescription: "Lightweight knit blanket sized for daytime naps and stroller walks. Sample description.",
    material: "Material details to be confirmed before launch.",
    care: "Wash care instructions to be confirmed before launch.",
    deliveryNote: "Delivery timeline confirmed at checkout once shipping partners are set.",
    stockCount: null,
    stockNote: null,
    isNew: true,
    isFeatured: true,
    images: buildImages(
      "/products/hero-blanket.jpg",
      "/products/gift-set.jpg",
      "Soft cotton blanket in dusty periwinkle and cream",
      "blanket",
      "gift",
    ),
  },
  {
    id: "ln-002",
    slug: "knitted-baby-cap",
    name: "Knitted baby cap with soft ties",
    category: "wear",
    categoryLabel: "Soft Wear",
    categoryTone: "blush",
    price: 490,
    ageGroup: "0-3",
    ageLabel: "0–3 months (confirm)",
    shortDescription: "Gentle pull-on bonnet with tiny bear ears and soft knit ties.",
    material: "Material details to be confirmed before launch.",
    care: "Wash care instructions to be confirmed before launch.",
    deliveryNote: "Delivery timeline confirmed at checkout once shipping partners are set.",
    stockCount: null,
    stockNote: null,
    isNew: true,
    isFeatured: true,
    images: buildImages(
      "/products/knitted-cap.jpg",
      "/products/ribbed-romper.jpg",
      "Pale blush knitted baby bonnet with soft ties",
      "cap",
      "romper",
    ),
  },
  {
    id: "ln-003",
    slug: "woven-muslin-wrap",
    name: "Woven muslin wrap",
    category: "swaddles",
    categoryLabel: "Swaddles & Muslins",
    categoryTone: "butter",
    price: 890,
    ageGroup: "3-6",
    ageLabel: "3–6 months (confirm)",
    shortDescription: "Breathable double-gauze square wrap for folding neatly into your daily bag.",
    material: "Material details to be confirmed before launch.",
    care: "Wash care instructions to be confirmed before launch.",
    deliveryNote: "Delivery timeline confirmed at checkout once shipping partners are set.",
    stockCount: null,
    stockNote: null,
    isNew: false,
    isFeatured: true,
    images: buildImages(
      "/products/muslin-wrap.jpg",
      "/products/hero-blanket.jpg",
      "Ivory and pale butter cotton muslin wraps",
      "muslin",
      "blanket",
    ),
  },
  {
    id: "ln-004",
    slug: "everyday-ribbed-romper",
    name: "Everyday ribbed romper",
    category: "wear",
    categoryLabel: "Soft Wear",
    categoryTone: "blush",
    price: 990,
    ageGroup: "3-6",
    ageLabel: "3–6 months (confirm)",
    shortDescription: "Easy one-piece ribbed romper with wooden buttons for quick changes.",
    material: "Material details to be confirmed before launch.",
    care: "Wash care instructions to be confirmed before launch.",
    deliveryNote: "Delivery timeline confirmed at checkout once shipping partners are set.",
    stockCount: null,
    stockNote: null,
    isNew: true,
    isFeatured: true,
    images: buildImages(
      "/products/ribbed-romper.jpg",
      "/products/knitted-cap.jpg",
      "Soft blush ribbed cotton baby romper with wooden buttons",
      "romper",
      "cap",
    ),
  },
  {
    id: "ln-005",
    slug: "hooded-bath-towel",
    name: "Hooded bath towel",
    category: "bath",
    categoryLabel: "Bath & Towels",
    categoryTone: "default",
    price: 1150,
    ageGroup: "6-12",
    ageLabel: "6–12 months (confirm)",
    shortDescription: "Soft ivory terry towel with periwinkle piping built to wrap gently after bath time.",
    material: "Material details to be confirmed before launch.",
    care: "Wash care instructions to be confirmed before launch.",
    deliveryNote: "Delivery timeline confirmed at checkout once shipping partners are set.",
    stockCount: null,
    stockNote: null,
    isNew: false,
    isFeatured: true,
    images: buildImages(
      "/products/hooded-towel.jpg",
      "/products/muslin-wrap.jpg",
      "Ivory hooded baby bath towel with periwinkle piping",
      "towel",
      "muslin",
    ),
  },
  {
    id: "ln-006",
    slug: "soft-knit-booties",
    name: "Soft knit booties",
    category: "wear",
    categoryLabel: "Soft Wear",
    categoryTone: "blush",
    price: 450,
    ageGroup: "6-12",
    ageLabel: "6–12 months (confirm)",
    shortDescription: "Stay-on ankle cuff knitwear placeholder for cool mornings indoors.",
    material: "Material details to be confirmed before launch.",
    care: "Wash care instructions to be confirmed before launch.",
    deliveryNote: "Delivery timeline confirmed at checkout once shipping partners are set.",
    stockCount: null,
    stockNote: null,
    isNew: false,
    isFeatured: false,
    images: buildImages(
      "/products/knit-booties.jpg",
      "/products/knitted-cap.jpg",
      "Tiny pale blush knitted baby booties with folded ankle cuffs",
      "booties",
      "cap",
    ),
  },
  {
    id: "ln-007",
    slug: "welcome-gift-set",
    name: "Welcome home gift set",
    category: "gifts",
    categoryLabel: "Gift Sets",
    categoryTone: "blush",
    price: 2290,
    ageGroup: "0-3",
    ageLabel: "0–3 months (confirm)",
    shortDescription: "Paired knit blanket, butter muslin wrap, and soft blush cap tied in a drawstring cotton pouch.",
    material: "Material details to be confirmed before launch.",
    care: "Wash care instructions to be confirmed before launch.",
    deliveryNote: "Delivery timeline confirmed at checkout once shipping partners are set.",
    stockCount: null,
    stockNote: null,
    isNew: true,
    isFeatured: true,
    images: buildImages(
      "/products/gift-set.jpg",
      "/products/hero-blanket.jpg",
      "Welcome home newborn gift pouch tied with periwinkle ribbon",
      "gift",
      "blanket",
    ),
  },
  {
    id: "ln-008",
    slug: "two-layer-swaddle-pair",
    name: "Two-layer muslin wrap pair",
    category: "swaddles",
    categoryLabel: "Swaddles & Muslins",
    categoryTone: "butter",
    price: 1590,
    ageGroup: "12-24",
    ageLabel: "12–24 months (confirm)",
    shortDescription: "Pair of generous lightweight cloths for naps, shade, and travel days.",
    material: "Material details to be confirmed before launch.",
    care: "Wash care instructions to be confirmed before launch.",
    deliveryNote: "Delivery timeline confirmed at checkout once shipping partners are set.",
    stockCount: null,
    stockNote: null,
    isNew: false,
    isFeatured: false,
    images: buildImages(
      "/products/muslin-wrap.jpg",
      "/products/fabric-macro.jpg",
      "Pair of ivory and butter double-gauze muslin wraps",
      "muslin",
      "towel",
    ),
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getCategoryBySlug(slug: string): CategoryInfo | undefined {
  return categories.find((c) => c.slug === slug);
}

export function getProductsByCategory(slug: string): Product[] {
  return products.filter((p) => p.category === slug);
}

export function getRelatedProducts(product: Product, limit = 3): Product[] {
  const sameCategory = products.filter(
    (p) => p.id !== product.id && p.category === product.category,
  );
  const others = products.filter(
    (p) => p.id !== product.id && p.category !== product.category,
  );
  return [...sameCategory, ...others].slice(0, limit);
}

export function filterAndSortProducts(options: {
  category?: string;
  age?: string;
  priceMax?: number;
  sort?: string;
  query?: string;
  onlyNew?: boolean;
}): Product[] {
  let list = [...products];

  if (options.onlyNew) {
    list = list.filter((p) => p.isNew);
  }
  if (options.category && options.category !== "all") {
    list = list.filter((p) => p.category === options.category);
  }
  if (options.age && options.age !== "all") {
    list = list.filter((p) => p.ageGroup === options.age);
  }
  if (typeof options.priceMax === "number" && options.priceMax > 0) {
    list = list.filter((p) => p.price <= options.priceMax!);
  }
  if (options.query && options.query.trim()) {
    const q = options.query.trim().toLowerCase();
    list = list.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        p.ageLabel.toLowerCase().includes(q),
    );
  }

  switch (options.sort) {
    case "price-asc":
      list.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      list.sort((a, b) => b.price - a.price);
      break;
    case "new":
      list.sort((a, b) => Number(b.isNew) - Number(a.isNew));
      break;
    default:
      list.sort((a, b) => Number(b.isFeatured) - Number(a.isFeatured));
      break;
  }

  return list;
}
