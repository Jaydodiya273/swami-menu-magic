/**
 * DISH PHOTOS
 * -----------
 * `dishImages` maps a dish `id` (from src/data/menu.ts) to its own photo.
 * Every dish on the menu has a unique photo here.
 *
 * To change a photo: replace the URL for that dish id.
 * If a dish id is missing, the category photo below is used instead.
 */
import dosa from "@/assets/food-dosa.jpg";
import idli from "@/assets/food-idli.jpg";
import thali from "@/assets/food-thali.jpg";
import coffee from "@/assets/food-coffee.jpg";
import generated from "./dish-images.generated.json";

export const dishImages: Record<string, string> = generated as Record<
  string,
  string
>;

export const categoryFallbackImages: Record<string, string> = {
  "South Indian": idli,
  Dosa: dosa,
  Uttappa: dosa,
  Thali: thali,
  "Hot Drinks": coffee,
  "Cold Drinks": coffee,
};

export const defaultDishImage = thali;
