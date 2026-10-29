// Single source of truth for the shop's contact details and stock content.
// Phone / WhatsApp use the UK international format so tel: and wa.me: work
// from any device.

import { FILIPINO_COOKING_NOODLES } from "./filipino-noodles";
import { FILIPINO_LIQUID_CONDIMENTS } from "./filipino-liquid";
import { FILIPINO_PASTA_AND_SAUCES } from "./filipino-pasta-sauces";
import { FILIPINO_POWDER_MIXES } from "./filipino-powder-mixes";
import { FILIPINO_TINS } from "./filipino-tins";
import { FILIPINO_INSTANT_FOOD } from "./filipino-instant-food";
import { FILIPINO_JARS } from "./filipino-jars";
import { CHINESE_PASTE_AND_SAUCES } from "./chinese-paste-sauces";
import { CHINESE_POWDER_MIXES_AND_SPICES } from "./chinese-powder-mixes";
import { THAI_LIQUID_CONDIMENTS } from "./thai-liquid";
import { THAI_PASTE_AND_SAUCES } from "./thai-paste-sauces";
import { THAI_PICKLED_GOODS } from "./thai-pickled-goods";
import { THAI_POWDER_MIXES_AND_SPICES } from "./thai-powder-mixes";
import { THAI_COOKING_INGREDIENTS } from "./thai-cooking-ingredients";
import { THAI_SNACKS } from "./thai-snacks";
import { THAI_TINS } from "./thai-tins";
import { THAI_BEVERAGES } from "./thai-beverages";
import { JAPANESE_LIQUID_CONDIMENTS } from "./japanese-liquid";
import { JAPANESE_PASTE_AND_SAUCES } from "./japanese-paste-sauces";
import { KOREAN_PASTE_AND_SAUCES } from "./korean-paste-sauces";
import { NIGERIAN_PASTE_AND_SAUCES } from "./nigerian-paste-sauces";
import { NIGERIAN_POWDER_MIXES_AND_SPICES } from "./nigerian-powder-mixes";
import { NIGERIAN_BEANS } from "./nigerian-beans";
import { NIGERIAN_FLOUR } from "./nigerian-flour";
import { NIGERIA } from "./nigeria";
import { GLOBAL_GRAINS } from "./global-grains";
import { GLOBAL_PANTRY_STAPLES } from "./global-pantry-staples";
import { GLOBAL_SEASONING } from "./global-seasoning";

export const STORE = {
  name: "Sumang Oriental Store",
  shortName: "Sumang",
  ownerName: "Sumang",
  tagline: "Asian & African Food Shop",
  logoUrl:
    "https://vibe.filesafe.space/1792247333609381621/attachments/6c387237-eed7-48d1-874d-54aa555f69d9.png",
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
  description?: string;
  cookingTips?: string;
  origin?: string;
  /** Cloud-storage URL for the product photo. */
  image?: string;
}

/** A sub-category child folder/group (e.g. "Liquid" under "Condiments & Sauces"). */
export interface ProductGroup {
  slug: string;
  name: string;
  blurb?: string;
  products?: Product[];
}

/** A sub-category within a country (e.g. Filipino "Condiments & Sauces", "Cooking noodles").
 *  Can hold direct `products` or nested `groups` (e.g. Liquid). */
export interface SubCategory {
  slug: string;
  name: string;
  blurb?: string;
  products?: Product[];
  groups?: ProductGroup[];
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
  /** Sub-categories with products or groups (for stand-alone global categories). */
  subCategories?: SubCategory[];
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
      NIGERIA,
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
    tagline: "Filipino, Thai, Indian, Korean & Chinese pantry staples",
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
            groups: [
              {
                slug: "liquid",
                name: "Liquid",
                blurb:
                  "Essential bottled soy sauces, cane vinegars, and classic paired value packs for authentic adobo, sawsawan dips, and marinades.",
                products: FILIPINO_LIQUID_CONDIMENTS,
              },
              {
                slug: "pasta-and-sauces",
                name: "Paste & Sauces",
                blurb:
                  "Iconic Filipino spaghetti sauces, savory Mang Tomas and Andok's all-purpose litson sauces, and spicy sautéed bagoong.",
                products: FILIPINO_PASTA_AND_SAUCES,
              },
              {
                slug: "powder-mixes",
                name: "Powder Mixes",
                blurb:
                  "All-in-one seasoning granules, sinigang broth mixes, and dry seasoning blends to bring homestyle Filipino flavor to your cooking.",
                products: FILIPINO_POWDER_MIXES,
              },
            ],
          },
          {
            slug: "cooking-noodles",
            name: "Cooking Noodles",
            blurb:
              "Pancit canton, bihon, sotanghon and miki - noodles for everyday Filipino dishes.",
            products: FILIPINO_COOKING_NOODLES,
          },
          {
            slug: "instant-food-soup-noodles",
            name: "Instant Food (soup, noodles)",
            blurb:
              "Quick-prep Filipino favourites: Lucky Me! Pancit Canton & Mami (Beef, Chicken, Chilimansi, Spicy Labuyo, Itnok), Mother's Best Arrozcaldo & Champorado porridges, and Nissin Cups (Chicken, Sotanghon, Bulalo, Seafood, Creamy & Spicy Seafood, Batchoy, Yakisoba).",
            products: FILIPINO_INSTANT_FOOD,
          },
          {
            slug: "tins",
            name: "TINS",
            blurb:
              "Filipino canned goods - Purefoods corned beef, Lady's Choice liver spreads, Jersey fruit creamers, Del Monte pineapple juice, Century tuna, 555 sardines, and Cabalen laing.",
            products: FILIPINO_TINS,
          },
          {
            slug: "jars",
            name: "Jars",
            blurb:
              "Filipino jarred staples - fruit preserves, halo-halo toppings, sandwich spreads, Lily's peanut butter, and Marisco Spanish sardines in glass jars.",
            products: FILIPINO_JARS,
          },
        ],
      },
      {
        slug: "thailand",
        name: "Thailand",
        flag: "🇹🇭",
        blurb: "Thai essentials - curry pastes, fish sauce, coconut milk and aromatic herbs.",
        items: [
          "Jasmine rice (Hom Mali)",
          "Fish sauce (nam pla)",
          "Green curry paste",
          "Red curry paste",
          "Massaman curry paste",
          "Coconut milk & cream",
          "Rice noodles (pad thai / rice stick)",
          "Sweet chilli sauce",
          "Palm sugar",
          "Tamarind concentrate",
          "Tom yum paste",
          "Kaffir lime leaves & lemongrass",
        ],
        subCategories: [
          {
            slug: "condiments-and-sauces",
            name: "Condiments & Sauces",
            blurb: "Essential Thai fish sauces, dipping sauces, soy sauces and seasoned glazes.",
            groups: [
              {
                slug: "liquid",
                name: "Liquid",
                blurb:
                  "Thai fish sauces (nam pla), thin and dark soy sauces, sweet chilli glazes, seasoned vinegars, and table dipping sauces.",
                products: THAI_LIQUID_CONDIMENTS,
              },
              {
                slug: "paste-and-sauces",
                name: "Paste & Sauces",
                blurb:
                  "Authentic Thai curry pastes, concentrated noodle soup broths, and Flying Goose sriracha hot sauces.",
                products: THAI_PASTE_AND_SAUCES,
              },
              {
                slug: "pickled-goods",
                name: "Pickled Goods",
                blurb: "Thai preserved mustard greens, bamboo shoots, and pickled whole garlic.",
                products: THAI_PICKLED_GOODS,
              },
              {
                slug: "powder-mixes-and-spices",
                name: "Powder Mixes & Spices",
                blurb:
                  "Thai dried chillies, FaThai chicken and pork seasoning powders, and aromatic seasoning blends for soups, stir-fries and marinades.",
                products: THAI_POWDER_MIXES_AND_SPICES,
              },
            ],
          },
          {
            slug: "cooking-ingredients",
            name: "Cooking Ingredients",
            blurb:
              "Authentic Thai tapioca pearls, flours, panko bread crumbs, and cooking essentials.",
            products: THAI_COOKING_INGREDIENTS,
          },
          {
            slug: "snacks",
            name: "Snacks",
            blurb:
              "Famous Koh-Kae crispy flavour-coated peanuts (Tom Yum, BBQ, Sriracha Chilli, Coconut Cream, Chicken) and popular Thai savoury treats.",
            products: THAI_SNACKS,
          },
          {
            slug: "tins",
            name: "Tins",
            blurb:
              "Authentic Thai canned coconut milk, jackfruit in syrup, banana blossom, yanang leaves extract, and young coconut meat slices in tins.",
            products: THAI_TINS,
          },
          {
            slug: "beverages",
            name: "Beverages",
            blurb:
              "Authentic Thai concentrated syrups, sala flavoured drink mixers, and traditional beverages.",
            products: THAI_BEVERAGES,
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
        subCategories: [
          {
            slug: "condiments-and-sauces",
            name: "Condiments & Sauces",
            blurb:
              "Essential Korean gochujang, ssamjang, doenjang pastes, glazes and dipping sauces for authentic Korean home cooking.",
            groups: [
              {
                slug: "paste-and-sauces",
                name: "Paste & Sauces",
                blurb:
                  "Authentic Korean gochujang red pepper pastes, ssamjang wraps, doenjang soybean pastes and seasoned glazes.",
                products: KOREAN_PASTE_AND_SAUCES,
              },
            ],
          },
        ],
      },
      {
        slug: "china",
        name: "Chinese",
        flag: "🇨🇳",
        blurb: "Chinese pantry - soy, oyster, hoisin, seasoning powders and authentic sauces.",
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
        subCategories: [
          {
            slug: "condiments-and-sauces",
            name: "Condiments & Sauces",
            blurb:
              "Classic Chinese sauces, bean pastes, marinades, seasoning powders and wok essentials for authentic homestyle cooking.",
            groups: [
              {
                slug: "paste-and-sauces",
                name: "Paste & Sauces",
                blurb:
                  "Authentic Lee Kum Kee marinades, chilli bean toban djan pastes, chilli garlic blends, and classic hoisin sauces.",
                products: CHINESE_PASTE_AND_SAUCES,
              },
              {
                slug: "powder-mixes-and-spices",
                name: "Powder Mixes & Spices",
                blurb:
                  "Essential Chinese seasoning powders, chicken bouillon granules, and vegetarian mushroom umami seasonings.",
                products: CHINESE_POWDER_MIXES_AND_SPICES,
              },
            ],
          },
        ],
      },
      {
        slug: "japan",
        name: "Japan",
        flag: "🇯🇵",
        blurb: "Japanese essentials - soy sauce, miso, mirin, rice vinegar and wasabi.",
        items: [
          "Soy sauce (shoyu)",
          "Miso paste",
          "Mirin (sweet rice wine)",
          "Rice vinegar (komezu)",
          "Sake (cooking)",
          "Dashi stock",
          "Wasabi paste",
          "Ponzu sauce",
          "Sesame oil (toasted)",
          "Nori (seaweed sheets)",
          "Kewpie mayonnaise",
          "Tonkatsu sauce",
        ],
        subCategories: [
          {
            slug: "condiments-and-sauces",
            name: "Condiments & Sauces",
            blurb:
              "Essential Japanese soy sauces, rice vinegars, mirin, miso pastes, teriyaki glazes, and wasabi for authentic Japanese home cooking.",
            groups: [
              {
                slug: "liquid",
                name: "Liquid",
                blurb:
                  "Japanese soy sauces (shoyu), rice vinegars (komezu), mirin sweet rice wine, cooking sake, and ponzu citrus dressings.",
                products: JAPANESE_LIQUID_CONDIMENTS,
              },
              {
                slug: "paste-and-sauces",
                name: "Paste & Sauces",
                blurb:
                  "Authentic Japanese miso pastes (white, red, and awase blends), teriyaki glazes, tonkatsu sauces, and wasabi pastes.",
                products: JAPANESE_PASTE_AND_SAUCES,
              },
            ],
          },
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
  groupSlug?: string;
  groupName?: string;
  flag?: string;
  accent: Accent;
}

/** Flatten every section/country item into one searchable list for the home + products search.
 *  Includes both the flat `items` lists and any sub-category `products` and nested `groups`. */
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
          for (const group of sub.groups ?? []) {
            for (const product of group.products ?? []) {
              entries.push({
                item: product.name,
                itemSlug: product.slug,
                sectionSlug: section.slug,
                sectionName: section.name,
                countrySlug: country.slug,
                countryName: country.name,
                subSlug: sub.slug,
                subName: sub.name,
                groupSlug: group.slug,
                groupName: group.name,
                flag: country.flag,
                accent: section.accent,
              });
            }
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
