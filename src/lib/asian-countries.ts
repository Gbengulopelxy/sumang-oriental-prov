import type { Country } from "./store";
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

export const ASIAN_COUNTRIES: Country[] = [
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
];
