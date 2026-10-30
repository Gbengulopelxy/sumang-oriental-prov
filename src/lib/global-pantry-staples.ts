import type { Product } from "./store";

/**
 * Backwards compatibility export
 */
export const GLOBAL_PANTRY_STAPLES: Product[] = [];

/**
 * Global Pantry Staples - Beans
 */
export const GLOBAL_BEANS: Product[] = [
  {
    slug: "tropical-sun-red-kidney-beans-large-bag",
    name: "Tropical Sun Red Kidney Beans (Large Bag)",
    brand: "Tropical Sun",
    category: "Beans",
    size: "1.5kg",
    origin: "Packaged in the UK",
    image:
      "https://vibe.filesafe.space/1792247333609381621/attachments/63c5b84f-56f1-4474-9f7b-5a3024243986.png",
  },
  {
    slug: "tropical-sun-red-kidney-beans-standard-pack",
    name: "Tropical Sun Red Kidney Beans (Standard Pack)",
    brand: "Tropical Sun",
    category: "Beans",
    size: "500g",
    origin: "Packaged in the UK",
    image:
      "https://vibe.filesafe.space/1792247333609381621/attachments/78cda48c-d070-4044-b7af-f9ee7e7bb9c2.png",
  },
];

/**
 * Global Pantry Staples - Flour
 */
export const GLOBAL_FLOUR: Product[] = [
  {
    slug: "tropical-sun-cassava-flour",
    name: "Tropical Sun Cassava Flour",
    brand: "Tropical Sun",
    category: "Flour",
    size: "1.5kg",
    origin: "Packaged in the UK",
    image:
      "https://vibe.filesafe.space/1792247333609381621/attachments/5c15d998-08d6-48e5-8bfe-92716e678f78.png",
  },
  {
    slug: "tropical-sun-cornmeal-coarse-polenta",
    name: "Tropical Sun Cornmeal Coarse (Polenta)",
    brand: "Tropical Sun",
    category: "Flour",
    size: "1.5kg",
    origin: "Packaged in the UK",
    image:
      "https://vibe.filesafe.space/1792247333609381621/attachments/f87efe91-40d1-4e38-a874-3a497c34d975.png",
  },
  {
    slug: "tropical-sun-cornmeal-fine-polenta",
    name: "Tropical Sun Cornmeal Fine (Polenta)",
    brand: "Tropical Sun",
    category: "Flour",
    size: "1.5kg",
    origin: "Packaged in the UK",
    image:
      "https://vibe.filesafe.space/1792247333609381621/attachments/6115bf3f-9962-4553-b86c-e4a96456be8a.png",
  },
  {
    slug: "tropical-sun-semolina-coarse",
    name: "Tropical Sun Semolina Coarse",
    brand: "Tropical Sun",
    category: "Flour",
    size: "1.5kg",
    origin: "Packaged in the UK",
    image:
      "https://vibe.filesafe.space/1792247333609381621/attachments/53480c90-abcc-4cf0-87cd-7296e6f0cde4.png",
  },
  {
    slug: "tropical-sun-semolina-fine",
    name: "Tropical Sun Semolina Fine",
    brand: "Tropical Sun",
    category: "Flour",
    size: "1.5kg",
    origin: "Packaged in the UK",
    image:
      "https://vibe.filesafe.space/1792247333609381621/attachments/fff12573-2157-402c-a52c-ac446df588e2.png",
  },
  {
    slug: "tropical-sun-yam-flour",
    name: "Tropical Sun Yam Flour",
    brand: "Tropical Sun",
    category: "Flour",
    size: "1.5kg",
    origin: "Packaged in the UK",
    image:
      "https://vibe.filesafe.space/1792247333609381621/attachments/dd9c13b8-3b55-43cf-9a7c-4f8ebe23ffd0.png",
  },
];

/**
 * Global Pantry Staples sub-categories / groups
 */
export const GLOBAL_PANTRY_STAPLES_GROUPS = [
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
];
