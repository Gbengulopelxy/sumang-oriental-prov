// Single source of truth for the shop's contact details and stock content.
// Phone / WhatsApp use the UK international format so tel: and wa.me: work
// from any device.

export const STORE = {
  name: "Sumang Oriental Store",
  shortName: "Sumang",
  ownerName: "Sumang",
  tagline: "Asian & African Food Shop",
  phoneDisplay: "07725 837575",
  phoneTel: "+447725837575",
  whatsapp: "447725837575",
  email: "litosumang@yahoo.co.uk",
  address: {
    line1: "12 Wellington Road",
    town: "Rhyl",
    postcode: "LL18 1BG",
    region: "North Wales",
    full: "12 Wellington Road, Rhyl, LL18 1BG",
  },
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent("12 Wellington Road, Rhyl, LL18 1BG"),
  hoursNote: "Opening hours can change - please call ahead to confirm.",
  hours: [
    { day: "Mon – Fri", time: "9:00 – 18:00" },
    { day: "Saturday", time: "9:00 – 19:00" },
    { day: "Sunday", time: "10:00 – 16:00" },
  ],
} as const;

/** Build a WhatsApp deep link, optionally pre-filling a message. */
export function whatsappLink(message?: string): string {
  const base = `https://wa.me/${STORE.whatsapp}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

/** Accent colours shared across the food sections. */
export type Accent = "terracotta" | "amber" | "leaf";

/** Tailwind class sets for each accent, used on the products + home pages. */
export const ACCENT_CLASSES: Record<
  Accent,
  { badge: string; dot: string; ring: string; gradient: string; soft: string }
> = {
  terracotta: {
    badge: "bg-primary/15 text-primary",
    dot: "bg-primary",
    ring: "ring-primary/30",
    gradient: "from-primary/20 to-primary/5",
    soft: "bg-primary/10",
  },
  amber: {
    badge: "bg-primary/20 text-primary",
    dot: "bg-primary",
    ring: "ring-primary/30",
    gradient: "from-primary/20 to-primary/5",
    soft: "bg-primary/10",
  },
  leaf: {
    badge: "bg-primary/15 text-primary",
    dot: "bg-primary",
    ring: "ring-primary/30",
    gradient: "from-primary/20 to-primary/5",
    soft: "bg-primary/10",
  },
};

/** A sellable product: name, a short description, an optional photo, size/weight,
 *  category details, and the WhatsApp order message is generated from the name. */
export interface Product {
  slug: string;
  name: string;
  brand?: string;
  category: string;
  size?: string;
  description: string;
  cookingTips?: string;
  origin?: string;
  /** Cloud-storage URL for the product photo. */
  image?: string;
}

/** A sub-category within a country (e.g. Filipino "Cooking noodles").
 *  Countries without sub-categories keep their flat `items` list instead. */
export interface SubCategory {
  slug: string;
  name: string;
  blurb?: string;
  products?: Product[];
}

/** A country (or cuisine) with its flag emoji and a sample catalogue.
 *  `items` is the flat list; `subCategories` is the structured drill-down. */
export interface Country {
  slug: string;
  name: string;
  flag: string;
  blurb: string;
  items: string[];
  subCategories?: SubCategory[];
}

/** A top-level food section. African & Asian food are organised by country;
 *  Spices & Seasonings is a flat catalogue. */
export interface FoodSection {
  slug: string;
  name: string;
  tagline: string;
  blurb: string;
  accent: Accent;
  /** Country drill-down for African & Asian food. */
  countries?: Country[];
  /** Flat catalogue for sections not split by country (e.g. spices). */
  items?: string[];
}

export const FOOD_SECTIONS: FoodSection[] = [
  {
    slug: "african-food",
    name: "African Food",
    tagline: "West, Central & East African staples",
    blurb:
      "Everyday favourites and hard-to-find ingredients from across the continent - tap a country to browse the catalogue.",
    accent: "terracotta",
    countries: [
      {
        slug: "nigeria",
        name: "Nigeria",
        flag: "🇳🇬",
        blurb: "Pantry staples of West African cooking - soups, swallows and suya.",
        items: [
          "Egusi (melon seeds)",
          "Yam flour (elubo / poundo)",
          "Garri - yellow & white",
          "Palm oil",
          "Stockfish (okporoko)",
          "Dried crayfish",
          "Scotch bonnet (ata rodo)",
          "Ogbono seeds",
          "Dried bitter leaves",
          "Semovita",
          "Suya spice",
          "Indomie-style noodles",
        ],
      },
      {
        slug: "ghana",
        name: "Ghana",
        flag: "🇬🇭",
        blurb: "Coastal classics - shito, kenkey and jollof.",
        items: [
          "Shito (pepper sauce)",
          "Groundnut paste",
          "Gari (Ghana style)",
          "Dried shrimp & prawns",
          "Jollof spice",
          "Prekese",
          "Kenkey / banku flour",
          "Palm soup base",
          "Koose (bean) flour",
          "Cocoa powder",
          "Okra (dried)",
          "Smoked fish",
        ],
      },
      {
        slug: "kenya",
        name: "Kenya",
        flag: "🇰🇪",
        blurb: "East African favourites - ugali, irio and nyama choma.",
        items: [
          "Maize meal (ugali flour)",
          "Sukuma wiki (dried greens)",
          "Pilau spice",
          "Chapati flour (atta)",
          "Nyama choma spice",
          "Kenyan tea (Ketepa)",
          "Dengu (lentils)",
          "Githeri beans",
          "Matoke (plantain)",
          "Mursik cultures",
          "Mukimo mix",
          "Dhania (coriander)",
        ],
      },
      {
        slug: "cameroon",
        name: "Cameroon",
        flag: "🇨🇲",
        blurb: "Central African heat - ndolé, eru and mbongo.",
        items: [
          "Ndolé leaves",
          "Eru (wild leaves)",
          "Bobolo (fermented cassava)",
          "Achu (yellow cocoyam)",
          "Smoked fish (poisson braisé)",
          "Mbongo spice",
          "Cameroon pepper",
          "Egusi (Cameroon style)",
          "Bitter leaves",
          "Palm nut soup base",
          "Ndjà spice",
          "Peppers (pèbè)",
        ],
      },
    ],
  },
  {
    slug: "asian-food",
    name: "Asian Food",
    tagline: "Filipino, Indian, Korean & Chinese pantry staples",
    blurb:
      "Rice, noodles, sauces and store-cupboard staples from across Asia - tap a country to browse the catalogue.",
    accent: "amber",
    countries: [
      {
        slug: "philippines",
        name: "Philippines",
        flag: "🇵🇭",
        blurb: "Filipino pantry - patis, bagoong and sinigang.",
        items: [
          "Jasmine rice",
          "Patis (fish sauce)",
          "Bagoong (shrimp paste)",
          "Sinigang mix",
          "Adobo mix",
          "Sisig seasoning",
          "Coconut milk (gata)",
          "Pancit noodles",
          "Ube (purple yam)",
          "Dried mango",
          "Tuyo (dried fish)",
          "Cane vinegar (sukang)",
        ],
        subCategories: [
          {
            slug: "condiments-and-sauces",
            name: "Condiments & Sauces",
            blurb: "Patis, bagoong, vinegars and the bottled sauces that flavour Filipino cooking.",
          },
          {
            slug: "cooking-noodles",
            name: "Cooking Noodles",
            blurb:
              "Pancit canton, bihon, sotanghon and miki - noodles for everyday Filipino dishes.",
            products: [
              {
                slug: "super-q-special-pancit-canton-454g",
                name: "Super Q Special Pancit Canton",
                brand: "Super Q (福壽麵)",
                category: "Cooking Noodles",
                size: "454g (Net wt. 454g. +5%)",
                origin: "Product of the Philippines",
                image:
                  "https://vibe.filesafe.space/1792247333609381621/attachments/753091b2-4b02-48d8-ad2c-7176548c5733.png",
                description:
                  "Special Chinese-style dried yellow wheat noodles, perfect for classic Filipino Pancit Canton stir-fries with vegetables, pork, chicken or prawns. Pre-fried wheat noodles that absorb broth and savoury sauces quickly while keeping their firm, springy bite.",
                cookingTips:
                  "Quick-cooking: simmer in chicken or pork broth with sautéed garlic, onions, soy sauce and calamansi/lemon for 3–5 minutes until tender and glossy.",
              },
              {
                slug: "delicious-special-mami-miki-molo-noodles",
                name: "Delicious Special Mami • Miki • Molo",
                brand: "Delicious (Gold Label)",
                category: "Cooking Noodles",
                size: "Makes 5 plates (200g)",
                origin: "Product of the Philippines",
                image:
                  "https://vibe.filesafe.space/1792247333609381621/attachments/4d27a94a-5406-4346-9f3d-c0de5a8d5057.png",
                description:
                  "Traditional Filipino flat yellow wheat noodles made with premium wheat flour and eggs. Crafted for authentic hot Chicken Mami noodle soup, stir-fried Pancit Miki, and savoury Molo dumpling soup. Firm, silky, and absorbs rich savory broths beautifully.",
                cookingTips:
                  "For classic Chicken Mami, simmer noodles in boiling chicken broth for 3–4 minutes. Serve topped with shredded chicken, boiled egg, toasted garlic flakes, and chopped spring onions.",
              },
              {
                slug: "fiesta-pinoy-miki-dried-noodles-250g",
                name: "Fiesta Pinoy Miki Dried Noodles",
                brand: "Fiesta Pinoy",
                category: "Cooking Noodles",
                size: "250g (8.8 oz)",
                origin: "Product of the Philippines",
                image:
                  "https://vibe.filesafe.space/1792247333609381621/attachments/6011f06a-35d4-4c72-b549-c09ac958c970.png",
                description:
                  "Traditional Filipino round yellow wheat miki noodles, ideal for classic Pancit Miki Guisado stir-fries and hearty noodle soups. Holds its firm, chewy texture excellently when simmered in savoury broths or tossed with meats and crisp vegetables.",
                cookingTips:
                  "For Pancit Miki stir-fry: parboil for 2-3 minutes (or add directly to simmering seasoned broth) until tender, then toss with sautéed garlic, onions, pork or chicken, cabbage, carrots, soy sauce, and calamansi.",
              },
              {
                slug: "royal-premium-spaghetti-400g",
                name: "Royal Premium Spaghetti",
                brand: "Royal (Over 100 Years of Pasta Perfection)",
                category: "Cooking Noodles",
                size: "Family Size · 400g (0.88 lb)",
                origin: "Product of the Philippines · Halal Certified",
                image:
                  "https://vibe.filesafe.space/1792247333609381621/attachments/1c596a0c-80de-4b1b-87de-9b2ee3c7b5d7.png",
                description:
                  "The gold standard for authentic Filipino sweet spaghetti. Crafted from premium semolina wheat with a special formulation that stays firm even when overcooked (up to 14 minutes), preventing soggy noodles. Halal certified and trusted by Filipino households for over a century for birthdays, fiestas, and everyday family meals.",
                cookingTips:
                  "Cook in rolling boiling salted water for 9-11 minutes. Toss with sweet Filipino-style spaghetti sauce, sliced Filipino red hotdogs, ground pork or beef, and top generously with grated cheddar cheese.",
              },
              {
                slug: "buenas-chinese-vermicelli-miswa-227g",
                name: "Buenas Chinese Vermicelli (Miswa)",
                brand: "Buenas (Gem Foods International)",
                category: "Cooking Noodles",
                size: "227g (8 oz)",
                origin: "Product of the Philippines",
                image:
                  "https://vibe.filesafe.space/1792247333609381621/attachments/71761364-bedd-423b-83e9-0fcf0b2538dc.png",
                description:
                  "Fine, delicate wheat flour vermicelli noodles traditionally used in classic Filipino Miswa soups with meatballs (Almondigas), patola (sponge gourd), or sardines. Cooks exceptionally fast, softening in savoury broth to create a hearty, comforting, thick soup.",
                cookingTips:
                  "Quick-cooking: add directly to a simmering pan of seasoned soup or boiling broth with sautéed garlic, onions, and meatballs or patola. Cook for just 2-3 minutes until tender and serve immediately.",
              },
              {
                slug: "royal-premium-elbow-macaroni-400g",
                name: "Royal Premium Elbow Macaroni",
                brand: "Royal (Over 100 Years of Pasta Perfection)",
                category: "Cooking Noodles",
                size: "400g (0.88 lb)",
                origin: "Product of the Philippines · Halal Certified",
                image:
                  "https://vibe.filesafe.space/1792247333609381621/attachments/93b55571-f026-46b7-9dc1-da0a85aedf29.png",
                description:
                  "The beloved pantry staple for authentic Filipino Sopas (creamy chicken macaroni soup) and baked macaroni. Made from premium quality semolina wheat with a special formula designed to stay firm even when overcooked (up to 14 minutes), keeping its shape in rich, simmering broths.",
                cookingTips:
                  "For classic Chicken Sopas: boil in salted water for 8-10 minutes, or add directly to shredded chicken broth simmered with evaporated milk, hotdogs, carrots, and cabbage.",
              },
              {
                slug: "royal-premium-salad-macaroni-400g",
                name: "Royal Premium Salad Macaroni",
                brand: "Royal (Over 100 Years of Pasta Perfection)",
                category: "Cooking Noodles",
                size: "400g (0.88 lb)",
                origin: "Product of the Philippines · Halal Certified",
                image:
                  "https://vibe.filesafe.space/1792247333609381621/attachments/36900628-132a-4d71-b3fd-ae41a68b2d54.png",
                description:
                  "Specially crafted short-cut macaroni tubes for traditional Filipino Macaroni Salad and Sweet Chicken Macaroni Salad. Stays firm and plump even when overcooked (up to 15 minutes) or chilled in creamy dressings with condensed milk, mayonnaise, pineapple tidbits, raisins, and cheese.",
                cookingTips:
                  "Cook in rolling boiling salted water for 9-11 minutes until al dente. Drain thoroughly and let cool completely before tossing with mayonnaise, sweetened condensed milk, fruit cocktail, and shredded chicken or cheese.",
              },
              {
                slug: "buenas-flour-sticks-pancit-kanton-454g",
                name: "Buenas Flour Sticks Pancit Kanton",
                brand: "Buenas (Gem Foods International)",
                category: "Cooking Noodles",
                size: "Compact Size · 454g (16 oz)",
                origin: "Product of the Philippines · Export Quality",
                image:
                  "https://vibe.filesafe.space/1792247333609381621/attachments/50b2e94e-94ce-4864-95af-31155df012c5.png",
                description:
                  "Traditional Philippine wheat flour sticks (Pancit Canton) packed in an eco-friendly compact format with less packaging while maintaining the full 454g portion. Sturdy, golden-fried noodles that soak up garlic, soy sauce, calamansi, and rich stock without becoming mushy.",
                cookingTips:
                  "Boil 6 cups of water or seasoned broth. Add the pancit kanton noodles for 1 minute to soften, drain, then toss into your sautéed meat, shrimp, shredded cabbage, carrots, and oyster/soy sauce mixture until sauce is absorbed.",
              },
              {
                slug: "pearl-delight-flour-sticks-pancit-canton-227g",
                name: "Pearl Delight Flour Sticks Pancit Canton",
                brand: "Pearl Delight (PearlFoods Int'l)",
                category: "Cooking Noodles",
                size: "227g (8 oz)",
                origin: "Product of the Philippines",
                image:
                  "https://vibe.filesafe.space/1792247333609381621/attachments/6fe9701c-1842-49bd-b43f-aa0ba8ce01c5.png",
                description:
                  "Classic Filipino-style pre-fried wheat flour sticks (Rouleau de Farine) in a handy 227g portion for quick family lunches and dinners. Absorbs savoury chicken or pork stock swiftly while delivering a springy, pleasant chew.",
                cookingTips:
                  "Sauté garlic, onions, pork or chicken strips, shrimp, and sliced vegetables. Pour in 1.5 cups of broth seasoned with soy sauce and calamansi, bring to a boil, then add the flour sticks and simmer until the liquid is fully absorbed.",
              },
              {
                slug: "pancit-hab-hab-lucban-miki-500g",
                name: "Pancit Hab-Hab (Lucban Miki)",
                brand: "Center Miki Factory (Old Center Panciteria - Lucban Miki Since 1937)",
                category: "Cooking Noodles",
                size: "500g (17.637 oz)",
                origin: "Product of Lucban, Quezon, Philippines",
                image:
                  "https://vibe.filesafe.space/1792247333609381621/attachments/e54b37f2-6f09-48d9-b457-95310a887568.png",
                description:
                  "The original and famous Pancit Hab-hab dried miki noodles from Lucban, Quezon, produced by the historic Center Miki Factory established in 1937. Uniquely crafted to be eaten traditionally off a fresh banana leaf without utensils (hab-hab style) with a splash of spiced coconut vinegar.",
                cookingTips:
                  "Sauté pork belly, chayote, carrots, and bok choy with broth and soy sauce. Simmer the miki noodles directly in the savoury broth until tender and moist. Serve hot on a banana leaf and drizzle with spiced vinegar before eating.",
              },
              {
                slug: "hobe-special-quick-cook-bihon-454g",
                name: "Hobe Special Quick Cook Bihon",
                brand: "Hobe (Every Mother's Choice)",
                category: "Cooking Noodles",
                size: "454g (16 oz / 1 lb)",
                origin: "Product of the Philippines · Halal & FDA Registered",
                image:
                  "https://vibe.filesafe.space/1792247333609381621/attachments/3c4f396d-d2f9-41a9-883b-96b3cf7ab512.png",
                description:
                  "Premium cornstarch bihon sticks (nouilles de fécule de maïs) ready in less than 5 minutes. The gold standard for authentic Filipino Pancit Bihon Guisado. Translucent, fine, and firm noodles that absorb flavourful chicken or pork stock effortlessly without getting mushy.",
                cookingTips:
                  "Quick-cooking formula requires no pre-soaking. Simply submerge directly into your boiling seasoned meat and vegetable broth for 3-5 minutes, tossing continuously until the noodles absorb all the sauce and turn soft and glossy.",
              },
              {
                slug: "delicious-special-odong-noodles-100g",
                name: "Delicious Special O'dong Noodles",
                brand: "Delicious (55th Anniversary Celebration · Halal)",
                category: "Cooking Noodles",
                size: "Makes 2 Plates · 100g (3.53 oz)",
                origin: "Product of the Philippines · 100% Imported Wheat",
                image:
                  "https://vibe.filesafe.space/1792247333609381621/attachments/b9fd650a-e3c2-4b75-b20a-0419aaf8eee4.png",
                description:
                  "Special 1.68mm thick straight yellow wheat noodles, universally beloved across the Visayas and Mindanao for the iconic Sardines with Odong soup. All-natural with no preservatives added, cooking tender in just 3 minutes with a smooth, firm texture that holds up in thick soups.",
                cookingTips:
                  "Sauté garlic and onions, pour in canned sardines in tomato sauce with 2 cups of water, bring to a rolling boil, and drop in the O'dong noodles. Cook for 3 minutes until tender, then fold in tinapa or fresh pechay/patola leaves.",
              },
              {
                slug: "super-q-special-palabok-500g",
                name: "Super Q Special Palabok Cornstarch Noodles",
                brand: "Super Q (Proudly Philippine Made · Kim Chiu Choice)",
                category: "Cooking Noodles",
                size: "500g (17.64 oz) · 10% More Value Pack",
                origin: "Product of the Philippines",
                image:
                  "https://vibe.filesafe.space/1792247333609381621/attachments/eedf4c3a-ca28-4f15-b80f-0f93dadc4cfe.png",
                description:
                  "Thick, translucent cornstarch noodles formulated specifically for festive Filipino Pancit Palabok and Pancit Luglug. Sturdy and chewy noodles designed to hold generous ladles of golden shrimp-annatto sauce, crushed chicharon, flaked tinapa, and hard-boiled eggs.",
                cookingTips:
                  "Soak noodles in tap water for 30-40 minutes (or overnight) to soften. Cook in boiling water for 8-10 minutes until tender yet chewy, drain thoroughly, and top generously with warm rich shrimp sauce and traditional toppings.",
              },
              {
                slug: "super-q-golden-bihon-500g",
                name: "Super Q Golden Bihon Cornstarch Sticks",
                brand: "Super Q (The Original · 玉米粉)",
                category: "Cooking Noodles",
                size: "500g (+5% net wt.)",
                origin: "Product of the Philippines",
                image:
                  "https://vibe.filesafe.space/1792247333609381621/attachments/e00eb969-e7bd-4329-981f-c409c96c849c.png",
                description:
                  "The classic Filipino premium cornstarch noodle sticks known and trusted by home cooks and caterers nationwide. Bright golden bihon strands that yield a delicate, springy texture for everyday Pancit Bihon Guisado or mixed Bam-I (Bihon-Canton) fiesta platters.",
                cookingTips:
                  "Rinse briefly in water, then add directly to your simmering wok of seasoned chicken/pork broth and vegetables. Toss gently for 4-6 minutes until liquid is fully absorbed and noodles are soft and flavourful.",
              },
            ],
          },
          {
            slug: "tins-instant-noodles",
            name: "TINS Instant Noodles",
            blurb: "Quick instant noodle packs and cups for a fast Filipino-style meal.",
          },
          {
            slug: "jars",
            name: "Jars",
            blurb: "Jams, preserves and jarred Filipino favourites.",
          },
        ],
      },
      {
        slug: "india",
        name: "India",
        flag: "🇮🇳",
        blurb: "Indian staples - dal, ghee and whole spices.",
        items: [
          "Basmati rice",
          "Atta (chapati flour)",
          "Dal (lentils / toor)",
          "Garam masala",
          "Turmeric",
          "Ghee",
          "Mustard seeds",
          "Tamarind paste",
          "Besan (chana flour)",
          "Poha",
          "Curry leaves",
          "Paneer",
        ],
      },
      {
        slug: "korea",
        name: "Korea",
        flag: "🇰🇷",
        blurb: "Korean essentials - gochujang, kimchi and ramyeon.",
        items: [
          "Gochujang (red pepper paste)",
          "Gochugaru (chilli flakes)",
          "Kimchi",
          "Ramyeon (instant noodles)",
          "Sesame oil",
          "Doenjang (soybean paste)",
          "Gim (seaweed)",
          "Ssamjang",
          "Tteok (rice cakes)",
          "Dried anchovies",
          "Japchae (sweet potato noodles)",
          "Korean soy sauce",
        ],
      },
      {
        slug: "china",
        name: "China",
        flag: "🇨🇳",
        blurb: "Chinese pantry - soy, oyster and star anise.",
        items: [
          "Soy sauce (light & dark)",
          "Oyster sauce",
          "Hoisin sauce",
          "Sichuan peppercorns",
          "Dried shiitake",
          "Star anise",
          "Five-spice",
          "Lo mein noodles",
          "Rice vinegar",
          "Black bean sauce",
          "Dried bok choy",
          "Jasmine tea",
        ],
      },
    ],
  },
  {
    slug: "spices-seasonings",
    name: "Spices & Seasonings",
    tagline: "Bold blends for two worlds of cooking",
    blurb:
      "Fragrant blends for suya, yaji, curry and everything in between - the building blocks for Asian and African cooking.",
    accent: "leaf",
    items: [
      "Suya spice & yaji",
      "Nigerian curry powder",
      "Dried chillies (whole)",
      "Ground ginger",
      "Garlic powder",
      "Dawadawa (iru)",
      "Thyme & curry blend",
      "Nutmeg",
      "Coriander (dhania)",
      "Paprika",
      "Cumin",
      "Crayfish seasoning",
    ],
  },
];

/** Flatten every section's items for a quick count / search on the products page. */
export function totalItems(section: FoodSection): number {
  if (section.countries) {
    return section.countries.reduce((n, c) => n + c.items.length, 0);
  }
  return section.items?.length ?? 0;
}

/** Normalise a label into a URL-safe slug (used for deep-linking + scroll targets). */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** A single searchable product tied back to its section (and country, if any). */
export interface SearchEntry {
  item: string;
  itemSlug: string;
  sectionSlug: string;
  sectionName: string;
  countrySlug?: string;
  countryName?: string;
  subSlug?: string;
  subName?: string;
  flag?: string;
  accent: Accent;
}

/** Flatten every section/country item into one searchable list for the home + products search.
 *  Includes both the flat `items` lists and any sub-category `products`. */
export function buildSearchIndex(): SearchEntry[] {
  const entries: SearchEntry[] = [];
  for (const section of FOOD_SECTIONS) {
    if (section.countries) {
      for (const country of section.countries) {
        for (const item of country.items) {
          entries.push({
            item,
            itemSlug: slugify(item),
            sectionSlug: section.slug,
            sectionName: section.name,
            countrySlug: country.slug,
            countryName: country.name,
            flag: country.flag,
            accent: section.accent,
          });
        }
        for (const sub of country.subCategories ?? []) {
          for (const product of sub.products ?? []) {
            entries.push({
              item: product.name,
              itemSlug: product.slug,
              sectionSlug: section.slug,
              sectionName: section.name,
              countrySlug: country.slug,
              countryName: country.name,
              subSlug: sub.slug,
              subName: sub.name,
              flag: country.flag,
              accent: section.accent,
            });
          }
        }
      }
    } else if (section.items) {
      for (const item of section.items) {
        entries.push({
          item,
          itemSlug: slugify(item),
          sectionSlug: section.slug,
          sectionName: section.name,
          accent: section.accent,
        });
      }
    }
  }
  return entries;
}

/** Find a sub-category by section + country + sub slug. */
export function findSubCategory(
  sectionSlug: string,
  countrySlug: string,
  subSlug: string,
): SubCategory | undefined {
  const section = FOOD_SECTIONS.find((s) => s.slug === sectionSlug);
  const country = section?.countries?.find((c) => c.slug === countrySlug);
  return country?.subCategories?.find((s) => s.slug === subSlug);
}
