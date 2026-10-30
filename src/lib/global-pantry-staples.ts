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
export const GLOBAL_FLOUR: Product[] = [];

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
