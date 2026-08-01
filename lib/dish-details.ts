import type { MenuItem } from "@/lib/constants";

export type DishNutrition = {
  calories: string;
  protein: string;
  carbs: string;
  fat: string;
  servingNote: string;
};

export type DishDetails = {
  ingredients: string[];
  howMade: string[];
  nutrition: DishNutrition;
  spiceLevel: string;
  cookTime: string;
  bestWith?: string;
};

export const DISH_DETAILS: Record<string, DishDetails> = {
  "chicken-curry": {
    cookTime: "45-55 mins",
    spiceLevel: "Medium (customizable)",
    bestWith: "Steamed rice, tawa roti & salad",
    ingredients: [
      "Fresh chicken (bone-in preferred)",
      "Organic cold-press mustard oil (Uttarakhand)",
      "Onion, tomato & ginger-garlic paste",
      "Whole garlic bulbs",
      "Turmeric, red chili, coriander & garam masala",
      "Bay leaf, cinnamon & cloves",
      "Salt & fresh coriander",
    ],
    howMade: [
      "Heat mustard oil and temper with whole spices until aromatic.",
      "Sauté onion until golden, then add ginger-garlic and tomato masala.",
      "Add chicken pieces and roast well in the spice base.",
      "Slow-cook on low flame with measured water, strictly 1 kg per pot style.",
      "Finish with whole garlic and simmer until gravy is rich and chicken is tender.",
      "Adjust spice level to your preference before packing hot.",
    ],
    nutrition: {
      calories: "~280 kcal",
      protein: "~22 g",
      carbs: "~8 g",
      fat: "~18 g",
      servingNote: "Approx. values per 100g serving. May vary by portion.",
    },
  },
  "mutton-curry": {
    cookTime: "70-90 mins",
    spiceLevel: "Medium-High (customizable)",
    bestWith: "Steamed rice or tawa roti",
    ingredients: [
      "Premium mutton (bone-in cuts)",
      "Organic cold-press mustard oil (Uttarakhand)",
      "Onion, tomato & ginger-garlic paste",
      "Yogurt for tenderizing",
      "Red chili, turmeric, coriander & garam masala",
      "Black cardamom, bay leaf & peppercorn",
      "Salt & fresh coriander",
    ],
    howMade: [
      "Marinate mutton lightly with yogurt, salt and spices.",
      "Heat mustard oil and build a deep brown onion-tomato base.",
      "Add mutton and sear until the masala coats every piece.",
      "Slow-cook covered until meat is soft and gravy turns glossy.",
      "Finish on low flame for rich desi flavour and aroma.",
      "Customize spice heat before sealing for delivery.",
    ],
    nutrition: {
      calories: "~320 kcal",
      protein: "~24 g",
      carbs: "~6 g",
      fat: "~22 g",
      servingNote: "Approx. values per 100g serving. May vary by cut & portion.",
    },
  },
  "egg-curry": {
    cookTime: "25-30 mins",
    spiceLevel: "Medium (customizable)",
    bestWith: "Steamed rice or tawa roti",
    ingredients: [
      "Fresh boiled eggs",
      "Organic cold-press mustard oil",
      "Onion, tomato & ginger-garlic",
      "Turmeric, chili & coriander powder",
      "Garam masala & kitchen spices",
      "Salt & coriander garnish",
    ],
    howMade: [
      "Boil eggs, peel, and lightly score for better masala absorption.",
      "Prepare a fragrant onion-tomato gravy in mustard oil.",
      "Gently add eggs and simmer so they soak the gravy.",
      "Finish with garam masala and fresh coriander.",
      "Serve hot, available as 2-egg or 4-egg portions.",
    ],
    nutrition: {
      calories: "~190 kcal",
      protein: "~12 g",
      carbs: "~7 g",
      fat: "~13 g",
      servingNote: "Approx. values per egg with gravy. Based on 2-egg style.",
    },
  },
  rice: {
    cookTime: "15-20 mins",
    spiceLevel: "None",
    bestWith: "Any Niman curry",
    ingredients: [
      "Premium long-grain rice",
      "Filtered water",
      "A pinch of salt",
    ],
    howMade: [
      "Rinse rice thoroughly until water runs clear.",
      "Cook with measured water for fluffy, separate grains.",
      "Rest briefly, then fluff and pack fresh for delivery.",
    ],
    nutrition: {
      calories: "~130 kcal",
      protein: "~2.5 g",
      carbs: "~28 g",
      fat: "~0.3 g",
      servingNote: "Approx. values per 100g cooked rice.",
    },
  },
  "tawa-roti": {
    cookTime: "Made fresh to order",
    spiceLevel: "None",
    bestWith: "Chicken, mutton or egg curry",
    ingredients: [
      "Whole wheat flour (atta)",
      "Water",
      "A pinch of salt",
    ],
    howMade: [
      "Knead soft atta dough and rest briefly.",
      "Roll thin round rotis and cook on hot tawa.",
      "Serve soft and warm, perfect for scooping gravy.",
    ],
    nutrition: {
      calories: "~70-90 kcal",
      protein: "~2.5 g",
      carbs: "~15 g",
      fat: "~0.5 g",
      servingNote: "Approx. values per roti (without ghee).",
    },
  },
  salad: {
    cookTime: "Fresh cut",
    spiceLevel: "None",
    bestWith: "All curries",
    ingredients: [
      "Cucumber",
      "Tomato",
      "Onion",
      "Carrot",
      "Lemon & a pinch of salt (optional)",
    ],
    howMade: [
      "Wash and fresh-cut seasonal vegetables.",
      "Toss lightly for a crisp, refreshing side.",
      "Packed hygienically to stay crunchy on delivery.",
    ],
    nutrition: {
      calories: "~35 kcal",
      protein: "~1 g",
      carbs: "~7 g",
      fat: "~0.2 g",
      servingNote: "Approx. values per one-person salad bowl.",
    },
  },
  "gulab-jamun": {
    cookTime: "Ready to serve",
    spiceLevel: "Sweet",
    bestWith: "After any Niman meal",
    ingredients: [
      "Khoya / milk solids",
      "Flour & baking soda",
      "Sugar syrup (chasni)",
      "Cardamom & a hint of rose",
      "Ghee for frying",
    ],
    howMade: [
      "Prepare soft dough balls from milk solids.",
      "Fry gently until deep golden brown.",
      "Soak in warm fragrant sugar syrup until soft and juicy.",
      "Served warm as the classic desi sweet finish.",
    ],
    nutrition: {
      calories: "~140-160 kcal",
      protein: "~2 g",
      carbs: "~22 g",
      fat: "~6 g",
      servingNote: "Approx. values per piece.",
    },
  },
};

export function getDishDetails(item: MenuItem): DishDetails | undefined {
  return DISH_DETAILS[item.id];
}
