/**
 * DISH PHOTOS
 * -----------
 * `dishImages` maps a dish `id` (from src/data/menu.ts) to its own photo.
 * These are REAL food photographs (Creative Commons / public domain, sourced
 * via Openverse and Wikimedia Commons), one unique photo per dish.
 * They live in src/data/dish-images.generated.json.
 *
 * To change a photo: add or replace the URL for that dish id in
 * dish-images.generated.json (or add an entry to `manualDishImages` below).
 * If a dish id has no photo yet, the category photo below is used.
 */

import dosa from "@/assets/food-dosa.jpg";
import idli from "@/assets/food-idli.jpg";
import thali from "@/assets/food-thali.jpg";
import coffee from "@/assets/food-coffee.jpg";
import generated from "./dish-images.generated.json";

/** Add your own overrides here — these win over the generated photos. */
export const manualDishImages: Record<string, string> = {};

export const dishImages: Record<string, string> = {
  ...(generated as Record<string, string>),
  ...manualDishImages,
};

export const categoryFallbackImages: Record<string, string> = {
  "South Indian": idli,
  Dosa: dosa,
  Uttappa: dosa,
  Pantry: idli,
  Snacks: idli,
  "Salad & Raita": thali,
  "Hot Drinks": coffee,
  "Cold Drinks": coffee,
  Thali: thali,
  Breads: thali,
  Dal: thali,
  Punjabi: thali,
  Paneer: thali,
  Soup: coffee,
  "Special Vegetables": thali,
  Chinese: thali,
  "Chinese Starters": idli,
  "Rice & Biryani": thali,
};

export const defaultDishImage = thali;
