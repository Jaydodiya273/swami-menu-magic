/**
 * DISH PHOTO REPAIRS
 * ------------------
 * `src/data/dish-images.ts` resolves 26 dishes to retired Lovable asset URLs
 * (`/__l5e/...`) that no longer exist, so those dishes render a broken image
 * on the menu. This module points them at the hotel's own photographs in
 * `public/images/dishes/` instead.
 *
 * The shared mapping files are deliberately left untouched — this sits on top
 * of them. A dish only appears here when a photograph of that exact dish
 * exists on disk; anything ambiguous is left out so it falls back to the
 * category image rather than showing an unrelated photo.
 */

import {
  categoryFallbackImages,
  defaultDishImage,
  dishImages,
} from "./dish-images";
import type { MenuItem } from "./menu";

const DEAD = "/__l5e/";

/** Dish id -> a real photograph of that exact dish. */
export const dishPhotoOverrides: Record<string, string> = {
  "south-indian-idli-sambar": "/images/dishes/Idli%20Sambar.jpeg",
  "south-indian-double-idli-wada": "/images/dishes/Double%20Idli%20Wada.jpeg",
  "south-indian-idli-fry": "/images/dishes/Idli%20Fry.jpeg",
  "south-indian-dahi-wada-salted-sweet": "/images/dishes/Dahi%20Wada.jpeg",
  "dosa-ghee-plain-dosa": "/images/dishes/Ghee%20Plain%20Dosa.jpeg",
  "dosa-ghee-masala-dosa": "/images/dishes/Ghee%20Masala%20Dosa.jpeg",
  "dosa-butter-masala-dosa": "/images/dishes/Butter%20masala%20dosa.jpeg",
  "dosa-cheese-plain-dosa": "/images/dishes/Cheese%20plain%20dosa.jpeg",
  "dosa-cheese-butter-masala-dosa":
    "/images/dishes/cheese%20butter%20masala%20dos.jpeg",
  "dosa-onion-plain-dosa": "/images/dishes/Onian%20plain%20dosa.jpeg",
  "dosa-ghee-pudi-plain-dosa": "/images/dishes/Ghi%20pudina%20plain%20dosa.jpeg",
  "dosa-ghee-pudi-masala-dosa":
    "/images/dishes/Ghee%20pudina%20masala%20dosa.jpeg",
  "dosa-mysore-butter-plain-dosa":
    "/images/dishes/Mysore%20butter%20plan%20dosa.jpeg",
  "dosa-rava-plain-dosa": "/images/dishes/Rava%20Dosa.jpg",

  // The stored mapping percent-encodes the "&" as %26, which the static server
  // does not resolve and returns 404. A raw "&" in the path serves correctly.
  "soup-veg-hot-sour-soup": "/images/dishes/Veg%20Hot%20&%20Sour%20Soup.jpeg",
};

/**
 * Like `imageFor`, but repairs dead mappings: an override wins, a dead
 * `/__l5e/` URL counts as "no photo", and the dish then falls back to its
 * category image instead of rendering a broken picture.
 */
export function repairedImageFor(item: MenuItem): string {
  const override = dishPhotoOverrides[item.id];
  if (override) return override;

  const mapped = dishImages[item.id];
  if (mapped && !mapped.startsWith(DEAD)) return mapped;

  return categoryFallbackImages[item.category] ?? defaultDishImage;
}
