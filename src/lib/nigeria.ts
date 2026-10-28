import type { Country } from "./store";
import { NIGERIAN_PASTE_AND_SAUCES } from "./nigerian-paste-sauces";

/** Nigeria food catalogue, including the Condiments & Sauces drill-down. */
export const NIGERIA: Country = {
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
  subCategories: [
    {
      slug: "condiments-and-sauces",
      name: "Condiments & Sauces",
      blurb:
        "Essential Nigerian pepper soups, palm oil bases, seasoning pastes and bottled sauces for authentic West African cooking.",
      groups: [
        {
          slug: "paste-and-sauces",
          name: "Paste & Sauces",
          blurb:
            "Nigerian pepper soups, banga palm-fruit bases, ogbono and egusi soup pastes, and rich seasoning sauces.",
          products: NIGERIAN_PASTE_AND_SAUCES,
        },
      ],
    },
  ],
};
