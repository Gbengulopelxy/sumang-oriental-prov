// Single source of truth for the shop's contact details and stock content.
// Phone / WhatsApp use the UK international format so tel: and wa.me: work
// from any device.

import { FOOD_SECTIONS } from "./food-sections";
export { FOOD_SECTIONS };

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
  /** Direct product list for stand-alone sections without subcategories. */
  products?: Product[];
  /** Flat catalogue for sections not split by country (e.g. spices). */
  items?: string[];
}

/** Flatten every section's items for a quick count / search on the products page. */
export function totalItems(section: FoodSection): number {
  if (section.countries) {
    return section.countries.reduce((n, c) => n + c.items.length, 0);
  }
  if (section.products && section.products.length > 0) {
    return section.products.length;
  }
  if (section.subCategories && section.subCategories.length > 0) {
    return section.subCategories.reduce((n, sc) => {
      const prods = sc.products?.length ?? 0;
      const grpProds = sc.groups?.reduce((gn, g) => gn + (g.products?.length ?? 0), 0) ?? 0;
      return n + prods + grpProds;
    }, 0);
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
  image?: string | undefined;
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
              image: product.image,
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
                image: product.image,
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
    } else {
      if (section.subCategories && section.subCategories.length > 0) {
        for (const sub of section.subCategories) {
          for (const product of sub.products ?? []) {
            entries.push({
              item: product.name,
              itemSlug: product.slug,
              image: product.image,
              sectionSlug: section.slug,
              sectionName: section.name,
              subSlug: sub.slug,
              subName: sub.name,
              accent: section.accent,
            });
          }
          for (const group of sub.groups ?? []) {
            for (const product of group.products ?? []) {
              entries.push({
                item: product.name,
                itemSlug: product.slug,
                image: product.image,
                sectionSlug: section.slug,
                sectionName: section.name,
                subSlug: sub.slug,
                subName: sub.name,
                groupSlug: group.slug,
                groupName: group.name,
                accent: section.accent,
              });
            }
          }
        }
      }
      if (section.products && section.products.length > 0) {
        for (const product of section.products) {
          entries.push({
            item: product.name,
            itemSlug: product.slug,
            image: product.image,
            sectionSlug: section.slug,
            sectionName: section.name,
            accent: section.accent,
          });
        }
      }
      if (section.items) {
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
