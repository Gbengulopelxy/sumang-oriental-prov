import type { FoodSection } from "./store";
import { NIGERIA } from "./nigeria";
import { ASIAN_COUNTRIES } from "./asian-countries";
import { GLOBAL_GRAINS } from "./global-grains";
import { GLOBAL_BEANS, GLOBAL_FLOUR } from "./global-pantry-staples";
import { GLOBAL_SEASONING } from "./global-seasoning";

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
    countries: ASIAN_COUNTRIES,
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
  {
    slug: "global-grains",
    name: "Global Grains (Rices, Popcorn)",
    tagline: "Everyday & specialty rices, popping corn and bulk grains",
    blurb:
      "Essential long grain, easy cook, basmati, jasmine, sushi rices and popping corn from trusted global millers.",
    accent: "amber",
    products: GLOBAL_GRAINS,
    items: [
      "Long grain white rice",
      "Easy cook parboiled rice",
      "Basmati rice",
      "Jasmine fragrant rice",
      "Sushi & sticky rice",
      "Popping corn",
      "Brown whole grain rice",
      "Broken rice",
    ],
  },
  {
    slug: "global-pantry-staples",
    name: "Global Pantry Staples",
    tagline: "Essential oils, pulses, flours and universal cooking staples",
    blurb:
      "Everyday kitchen essentials - pure sunflower & vegetable oils, bulk sugar, salt, dried pulses and versatile pantry bases.",
    accent: "terracotta",
    subCategories: [
      {
        slug: "pantry-staples",
        name: "Pantry Staples",
        blurb: "Everyday kitchen essentials, beans, flours, and cooking staples.",
        groups: [
          {
            slug: "beans",
            name: "Beans",
            blurb: "Dry beans, pulses, and lentils.",
            products: GLOBAL_BEANS,
          },
          {
            slug: "flour",
            name: "Flour",
            blurb: "Wheat flour, specialty swallow flours, and starches.",
            products: GLOBAL_FLOUR,
          },
        ],
      },
    ],
    items: [
      "Pure vegetable cooking oil",
      "Sunflower oil",
      "Corn oil",
      "Granulated sugar",
      "Coarse & fine sea salt",
      "All-purpose wheat flour",
      "Baking powder & soda",
      "Vinegars & cooking basics",
    ],
  },
  {
    slug: "global-seasoning",
    name: "Global Seasoning (Herbs, Spices, Condiments)",
    tagline: "Universal herbs, aromatics, stock and table seasonings",
    blurb:
      "All-purpose seasoning powders, dried herbs, whole peppercorns, garlic, onion and international table condiments.",
    accent: "leaf",
    products: GLOBAL_SEASONING,
    items: [
      "All-purpose seasoning",
      "Black & white peppercorns",
      "Garlic & onion granules",
      "Mixed dried herbs",
      "Paprika & smoked paprika",
      "Bay leaves",
      "Bouillon & stock cubes",
      "Chilli flakes",
    ],
  },
];
