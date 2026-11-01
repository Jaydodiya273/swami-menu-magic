
/**
 * DISH PHOTOS
 * -----------
 * Image priority:
 * 1. Manual image overrides
 * 2. Local dish image mappings
 * 3. Generated dish image mappings
 * 4. Category fallback images
 */

import dosa from "@/assets/food-dosa.jpg";
import idli from "@/assets/food-idli.jpg";
import thali from "@/assets/food-thali.jpg";
import coffee from "@/assets/food-coffee.jpg";

import generated from "./dish-images.generated.json";
import local from "./dish-images.local.json";

// Existing manually selected real dish photos
import realButterMasalaDosa from "@/assets/dosa-butter-masala-dosa.jpg.asset.json";
import realCheeseButterMasalaDosa from "@/assets/dosa-cheese-butter-masala-dosa.jpg.asset.json";
import realCheesePlainDosa from "@/assets/dosa-cheese-plain-dosa.jpg.asset.json";
import realGheeMasalaDosa from "@/assets/dosa-ghee-masala-dosa.jpg.asset.json";
import realGheePlainDosa from "@/assets/dosa-ghee-plain-dosa.jpg.asset.json";
import realGheePudiMasalaDosa from "@/assets/dosa-ghee-pudi-masala-dosa.jpg.asset.json";
import realDoubleIdliWada from "@/assets/south-indian-double-idli-wada.jpg.asset.json";
import realIdliFry from "@/assets/south-indian-idli-fry.jpg.asset.json";
import realIdliSambar from "@/assets/south-indian-idli-sambar.jpg.asset.json";

/** Manual images always have the highest priority. */
export const manualDishImages: Record<string, string> = {
  "dosa-butter-masala-dosa": realButterMasalaDosa.url,
  "dosa-cheese-butter-masala-dosa": realCheeseButterMasalaDosa.url,
  "dosa-cheese-plain-dosa": realCheesePlainDosa.url,
  "dosa-ghee-masala-dosa": realGheeMasalaDosa.url,
  "dosa-ghee-plain-dosa": realGheePlainDosa.url,
  "dosa-ghee-pudi-masala-dosa": realGheePudiMasalaDosa.url,
  "south-indian-double-idli-wada": realDoubleIdliWada.url,
  "south-indian-idli-fry": realIdliFry.url,
  "south-indian-idli-sambar": realIdliSambar.url,
};

/** Combined image mappings. */
export const dishImages: Record<string, string> = {
  ...(generated as Record<string, string>),
  ...(local as Record<string, string>),
  ...manualDishImages,
};

/** Used when an individual dish photo is unavailable. */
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
