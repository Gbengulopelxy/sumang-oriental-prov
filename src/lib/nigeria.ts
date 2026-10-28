import type { Country } from "./store";
import { NIGERIAN_PASTE_AND_SAUCES } from "./nigerian-paste-sauces";
import { NIGERIAN_POWDER_MIXES_AND_SPICES } from "./nigerian-powder-mixes";

/** Nigeria food catalogue, including the Condiments & Sauces drill-down. */
export const NIGERIA: Country = {
  slug: "nigeria",
  name: "Nigeria",
  flag: "🇳🇬",
  blurb: "Pantry staples of West African cooking - soups, swallows, suya and savoury seasonings.",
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
  subCategories: [
    {
      slug: "condiments-and-sauces",
      name: "Condiments & Sauces",
      blurb:
        "Essential Nigerian pepper soups, palm oil bases, seasoning pastes, dry spices, and bouillon cubes for authentic West African cooking.",
      groups: [
        {
          slug: "paste-and-sauces",
          name: "Paste & Sauces",
          blurb:
            "Nigerian pepper sauces, jollof stew tomato mixes, and rich savoury cooking pastes.",
          products: NIGERIAN_PASTE_AND_SAUCES,
        },
        {
          slug: "powder-mixes-and-spices",
          name: "Powder Mixes & Spices",
          blurb:
            "Authentic Nigerian suya kebab pepper mix, Ducros curry & thyme, Gino spice sachets, and Knorr seasoning cubes.",
          products: NIGERIAN_POWDER_MIXES_AND_SPICES,
        },
      ],
    },
    {
      slug: "pantry-staples",
      name: "Pantry Staples",
      blurb:
        "Everyday Nigerian kitchen essentials, grains, flours, swallows, oils, and cooking basics.",
      products: [],
    },
    {
      slug: "snacks",
      name: "Snacks",
      blurb: "Popular Nigerian savoury and sweet snacks, chin chin, plantain chips, and treats.",
      products: [],
    },
    {
      slug: "tins",
      name: "Tins",
      blurb:
        "Canned Nigerian and West African staples, tomatoes, corned beef, and preserved ingredients.",
      products: [],
    },
  ],
};
