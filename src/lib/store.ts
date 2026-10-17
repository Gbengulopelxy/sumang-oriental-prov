// Single source of truth for the shop's contact details and stock content.
// Phone / WhatsApp use the UK international format so tel: and wa.me: work
// from any device.

export const STORE = {
  name: "Sumang Oriental Store",
  shortName: "Sumang",
  ownerName: "Sumang",
  tagline: "African & Asian Food Shop",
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
  hoursNote: "Opening hours can change — please call ahead to confirm.",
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

export type CategoryAccent = "terracotta" | "amber" | "leaf";

export interface Category {
  slug: string;
  name: string;
  blurb: string;
  items: string[];
  accent: CategoryAccent;
}

export const CATEGORIES: Category[] = [
  {
    slug: "african-specialities",
    name: "African Specialities",
    blurb: "Everyday favourites and hard-to-find ingredients from across West and Central Africa.",
    items: [
      "Palm oil",
      "Egusi seeds",
      "Yam flour (elubo)",
      "Plantain",
      "Dried & smoked fish",
      "Scotch bonnet peppers",
    ],
    accent: "terracotta",
  },
  {
    slug: "asian-pantry",
    name: "Asian Pantry",
    blurb: "Rice, noodles and store-cupboard staples from South-East and East Asia.",
    items: [
      "Jasmine & basmati rice",
      "Rice noodles",
      "Soy & fish sauce",
      "Rice vinegar",
      "Sesame oil",
      "Curry pastes",
    ],
    accent: "amber",
  },
  {
    slug: "spices-seasonings",
    name: "Spices & Seasonings",
    blurb: "Bold, fragrant blends for suya, yaji, curry and everything in between.",
    items: [
      "Suya spice & yaji",
      "Curry powder",
      "Dried chillies",
      "Ground ginger",
      "Garlic powder",
      "Dawadawa",
    ],
    accent: "leaf",
  },
  {
    slug: "grains-flours",
    name: "Grains & Flours",
    blurb: "Flours, beans and grains for fufu, porridge and everyday meals.",
    items: ["Garri", "Fufu flour", "Beans", "Black-eyed peas", "Semolina", "Oats"],
    accent: "terracotta",
  },
  {
    slug: "sauces-condiments",
    name: "Sauces & Condiments",
    blurb: "Ready-to-use pepper sauces, shito and chilli oils with real bite.",
    items: ["Pepper sauce", "Ata din din", "Shito", "Sambal", "Chilli oil", "Palm-oil stew base"],
    accent: "amber",
  },
  {
    slug: "drinks-teas",
    name: "Drinks & Teas",
    blurb: "Hibiscus (zobo), malt drinks, coconut water and warming teas.",
    items: ["Hibiscus / zobo", "Malt drinks", "Coconut water", "Ginger tea", "Green tea", "Bissap"],
    accent: "leaf",
  },
];
