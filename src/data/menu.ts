/**
 * ============================================================
 * MENU DATA — THIS IS THE ONLY FILE YOU EDIT FOR THE MENU
 * ============================================================
 * The menu UI reads everything from the `menuItems` array below,
 * so you can add, remove or edit 260+ dishes here without touching
 * any design code.
 *
 * HOW TO ADD A DISH — copy this block and change the values:
 *
 *   {
 *     id: "dosa-masala",              // any unique text
 *     name: "Masala Dosa",
 *     price: 90,                       // number only, in rupees
 *     category: "Dosa",                // shown as a filter chip
 *     subcategory: "Plain Dosa",       // optional
 *     veg: true,                       // true = green veg dot
 *     image: dosa,                     // optional, see IMAGES below
 *     description: "",                 // optional, shown in the popup
 *     ingredients: [],                 // optional, shown in the popup
 *   },
 *
 * IMAGES: import a photo at the top of this file, e.g.
 *   import dosa from "@/assets/food-dosa.jpg";
 * then use `image: dosa`. If a dish has no image, a category
 * fallback image is used automatically.
 *
 * ⚠️ IMPORTANT: The dishes below are a SMALL SAMPLE placed here only
 * so the menu page works. They are NOT the hotel's real menu.
 * Replace them with the dishes, categories and prices from the
 * hotel's own menu card.
 */

import dosa from "@/assets/food-dosa.jpg";
import idli from "@/assets/food-idli.jpg";
import thali from "@/assets/food-thali.jpg";
import coffee from "@/assets/food-coffee.jpg";

export type MenuItem = {
  id: string;
  name: string;
  price: number;
  category: string;
  subcategory?: string;
  veg?: boolean;
  image?: string;
  description?: string;
  ingredients?: string[];
};

/** Fallback image used when a dish has no `image` of its own. */
export const categoryImages: Record<string, string> = {
  Breakfast: idli,
  Dosa: dosa,
  Meals: thali,
  Beverages: coffee,
};

export const fallbackImage = thali;

export function imageFor(item: MenuItem) {
  return item.image ?? categoryImages[item.category] ?? fallbackImage;
}

export const menuItems: MenuItem[] = [
  // ---------- SAMPLE DATA — REPLACE WITH THE REAL MENU ----------
  {
    id: "idli-plain",
    name: "Idli (2 pcs)",
    price: 50,
    category: "Breakfast",
    subcategory: "Idli",
    veg: true,
    image: idli,
  },
  {
    id: "idli-sambar",
    name: "Sambar Idli",
    price: 70,
    category: "Breakfast",
    subcategory: "Idli",
    veg: true,
    image: idli,
  },
  {
    id: "medu-vada",
    name: "Medu Vada (2 pcs)",
    price: 60,
    category: "Breakfast",
    subcategory: "Vada",
    veg: true,
  },
  {
    id: "upma",
    name: "Upma",
    price: 60,
    category: "Breakfast",
    subcategory: "Rava",
    veg: true,
  },
  {
    id: "dosa-plain",
    name: "Plain Dosa",
    price: 70,
    category: "Dosa",
    subcategory: "Plain Dosa",
    veg: true,
    image: dosa,
  },
  {
    id: "dosa-masala",
    name: "Masala Dosa",
    price: 90,
    category: "Dosa",
    subcategory: "Masala Dosa",
    veg: true,
    image: dosa,
  },
  {
    id: "dosa-butter-masala",
    name: "Butter Masala Dosa",
    price: 110,
    category: "Dosa",
    subcategory: "Masala Dosa",
    veg: true,
    image: dosa,
  },
  {
    id: "dosa-mysore-masala",
    name: "Mysore Masala Dosa",
    price: 110,
    category: "Dosa",
    subcategory: "Masala Dosa",
    veg: true,
    image: dosa,
  },
  {
    id: "uttapam-onion",
    name: "Onion Uttapam",
    price: 90,
    category: "Dosa",
    subcategory: "Uttapam",
    veg: true,
  },
  {
    id: "meals-south",
    name: "South Indian Meals",
    price: 160,
    category: "Meals",
    subcategory: "Unlimited",
    veg: true,
    image: thali,
  },
  {
    id: "meals-special",
    name: "Special Thali",
    price: 200,
    category: "Meals",
    subcategory: "Thali",
    veg: true,
    image: thali,
  },
  {
    id: "rice-curd",
    name: "Curd Rice",
    price: 90,
    category: "Rice",
    veg: true,
  },
  {
    id: "rice-lemon",
    name: "Lemon Rice",
    price: 90,
    category: "Rice",
    veg: true,
  },
  {
    id: "coffee-filter",
    name: "Filter Coffee",
    price: 30,
    category: "Beverages",
    subcategory: "Hot",
    veg: true,
    image: coffee,
  },
  {
    id: "tea",
    name: "Tea",
    price: 20,
    category: "Beverages",
    subcategory: "Hot",
    veg: true,
  },
  {
    id: "lassi-sweet",
    name: "Sweet Lassi",
    price: 60,
    category: "Beverages",
    subcategory: "Cold",
    veg: true,
  },
  // ---------- END OF SAMPLE DATA ----------
];

/** Category order on the menu page. Categories not listed appear after these. */
export const categoryOrder = [
  "Breakfast",
  "Dosa",
  "Meals",
  "Rice",
  "Beverages",
];

export function getCategories(items: MenuItem[]) {
  const found = Array.from(new Set(items.map((i) => i.category)));
  return found.sort((a, b) => {
    const ai = categoryOrder.indexOf(a);
    const bi = categoryOrder.indexOf(b);
    if (ai === -1 && bi === -1) return a.localeCompare(b);
    if (ai === -1) return 1;
    if (bi === -1) return -1;
    return ai - bi;
  });
}

export function getSubcategories(items: MenuItem[], category: string) {
  return Array.from(
    new Set(
      items
        .filter((i) => i.category === category && i.subcategory)
        .map((i) => i.subcategory as string),
    ),
  );
}

export function formatPrice(price: number) {
  return `₹${price.toLocaleString("en-IN")}`;
}
