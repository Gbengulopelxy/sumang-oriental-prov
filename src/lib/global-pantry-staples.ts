import type { Product } from "./store";

/**
 * Backwards compatibility export
 */
export const GLOBAL_PANTRY_STAPLES: Product[] = [];

/**
 * Global Pantry Staples - Beans
 */
export const GLOBAL_BEANS: Product[] = [];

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
