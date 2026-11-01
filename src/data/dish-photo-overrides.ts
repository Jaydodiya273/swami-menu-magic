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

  /* --- Repairs added for dishes that had no photograph at all. --- */
"dosa-mysore-plain-dosa": "/images/dishes/Mysore%20plane%20dosa.jpeg",
"dosa-paper-plain-dosa": "/images/dishes/paper%20Dosa.jpg",
"dosa-paper-butter-masala-dosa": "/images/dishes/Butter%20paper%20masala%20Dosa.jpg",
"pantry-chole-bhatura-big-puri": "/images/dishes/Chole%20Bhatura.jpeg",
"pantry-chole-puri-small-puri": "/images/dishes/Chole%20Puri.jpeg",
"pantry-puri-bhaji-small-puri": "/images/dishes/Puri%20Bhaji.jpeg",
"pantry-extra-bhatura-1-piece": "/images/dishes/Extra%20Bhatura.jpeg",
"pantry-extra-puri-5-pieces": "/images/dishes/Extra%20Puri.jpeg",
"salad-raita-curd-plate": "/images/dishes/Curd%20Plate%20Mix%20Raita.jpeg",
"hot-drinks-black-coffee": "/images/dishes/Black%20Coffe.jpeg",
"hot-drinks-nescafe-coffee": "/images/dishes/Nescafe%20Coffe.jpeg",
"cold-drinks-cold-coffee": "/images/dishes/Cold%20Coffe.jpeg",
"cold-drinks-water-bottle-1-ltr": "/images/dishes/Water%20Bottle.jpeg",
"breads-roti": "/images/dishes/Roti%20Ki%20Tokri.jpeg",
"punjabi-malai-kofta-sweet": "/images/dishes/Malai%20Kofta.jpeg",
"punjabi-stuff-tomato": "/images/dishes/Stuff%20Tomato%20(2).jpeg",
"punjabi-veg-jaipuri-sweet": "/images/dishes/Veg%20Jaipuri.jpeg",
"paneer-paneer-pasanda": "/images/dishes/Paneer%20PasandaPaneer.jpeg",
"paneer-paneer-manmohani": "/images/dishes/ManmohaniPaneer%20Punjabi.jpeg",
"paneer-paneer-punjabi": "/images/dishes/ManmohaniPaneer%20Punjabi.jpeg",
"paneer-paneer-makhanwala": "/images/dishes/Makhanwala%20Paneer%20Tikka%20Masala.jpeg",
"paneer-paneer-finger-masala": "/images/dishes/Paneer%20Finger.jpeg",
"special-vegetables-veg-patiyala": "/images/dishes/Veg%20paitiala.jpeg",
"special-vegetables-spl-swami-madras-veg": "/images/dishes/Spl%20Shami%20Madras%20Veg.jpeg",
"chinese-paneer-chilly-dry-gravy": "/images/dishes/paneer-chilly-dry-gravy.jpeg",
"chinese-paneer-manchurian-dry-gravy": "/images/dishes/paneer-manchurian-dry-gravy.jpeg",
"chinese-paneer-in-hot-garlic-sauce-dry-gravy": "/images/dishes/paneer-in-hot-garlic-sauce-dry-gravy.jpeg",
"chinese-paneer-65-dry-gravy": "/images/dishes/paneer-65-dry-gravy.jpeg",
"chinese-gobi-manchurian-dry-gravy": "/images/dishes/gobi-manchurian-dry-gravy.jpeg",
"chinese-potato-chilly-dry-gravy": "/images/dishes/potato-chilly-dry-gravy.jpeg",
"chinese-veg-american-chopsuey": "/images/dishes/veg-american-chopsuey.jpeg",
"chinese-veg-manchurian-dry-gravy": "/images/dishes/veg-manchurian-dry-gravy.jpeg",
"chinese-idli-chilly": "/images/dishes/idli-chilly.jpeg",
"chinese-veg-chowmein": "/images/dishes/veg-chowmein.jpeg",
"chinese-veg-hakka-noodles": "/images/dishes/veg-hakka-noodles.jpeg",
"chinese-veg-schezwan-noodles": "/images/dishes/veg-schezwan-noodles.jpeg",
"chinese-garlic-chilly-noodles": "/images/dishes/garlic-chilly-noodles.jpeg",
"chinese-veg-hong-kong-noodles": "/images/dishes/veg-hong-kong-noodles.jpeg",
"chinese-veg-fried-rice": "/images/dishes/veg-fried-rice.jpeg",
"chinese-mushroom-fried-rice": "/images/dishes/mushroom-fried-rice.jpeg",
"chinese-veg-schezwan-fried-rice": "/images/dishes/veg-schezwan-fried-rice.jpeg",
"chinese-veg-manchurian-fried-rice": "/images/dishes/veg-manchurian-fried-rice.jpeg",
"chinese-starters-veg-lollypop": "/images/dishes/veg-lollypop.jpeg",
"chinese-starters-veg-hara-bhara-kabab": "/images/dishes/veg-hara-bhara-kabab.jpeg",
"chinese-starters-veg-golden-coin": "/images/dishes/veg-golden-coin.jpeg",
"chinese-starters-paneer-golden-finger": "/images/dishes/paneer-golden-finger.jpeg",
"chinese-starters-onion-ring-roll": "/images/dishes/onion-ring-roll.jpeg",
"chinese-starters-chinese-bhel": "/images/dishes/chinese-bhel.jpeg",
"rice-biryani-plain-steam-rice-full": "/images/dishes/plain-steam-rice-full.jpeg",
"rice-biryani-plain-steam-rice-half": "/images/dishes/plain-steam-rice-full.jpeg",
"rice-biryani-dal-rice": "/images/dishes/dal-rice.jpeg",
"rice-biryani-curd-rice": "/images/dishes/curd-rice.jpeg",
"rice-biryani-jeera-rice-full": "/images/dishes/jeera-rice-full.jpeg",
"rice-biryani-jeera-rice-half": "/images/dishes/jeera-rice-full.jpeg",
"rice-biryani-tomato-rice": "/images/dishes/tomato-rice.jpeg",
"rice-biryani-masala-rice": "/images/dishes/masala-rice.jpeg",
"rice-biryani-butter-dal-khichadi": "/images/dishes/butter-dal-khichadi.jpeg",
"rice-biryani-butter-palak-khichadi": "/images/dishes/butter-palak-khichadi.jpeg",
"rice-biryani-veg-pulav": "/images/dishes/veg-pulav.jpeg",
"rice-biryani-veg-navratan-pulav-sweet": "/images/dishes/veg-navratan-pulav-sweet.jpeg",
"rice-biryani-green-peas-pulav": "/images/dishes/green-peas-pulav.jpeg",
"rice-biryani-paneer-pulav": "/images/dishes/paneer-pulav.jpeg",
"rice-biryani-kashmiri-pulav-sweet": "/images/dishes/kashmiri-pulav-sweet.jpeg",
"rice-biryani-veg-biryani": "/images/dishes/veg-biryani.jpeg",
"rice-biryani-veg-hyderabadi-biryani": "/images/dishes/veg-hyderabadi-biryani.jpeg",
"rice-biryani-veg-dum-handi-biryani": "/images/dishes/veg-dum-handi-biryani.jpeg",
"rice-biryani-sambar-rice": "/images/dishes/sambar-rice.jpeg",
"rice-biryani-rasam-rice": "/images/dishes/rasam-rice.jpeg",
"dosa-paneer-ghee-masala-dosa": "/images/dishes/Ghee%20Masala%20Dosa.jpeg",
"dosa-cheese-masala-dosa": "/images/dishes/Masala%20Dosa.jpeg",
"dosa-cheese-butter-plain-dosa": "/images/dishes/Butter%20Plain%20Dosa.jpeg",
"dosa-rava-butter-plain-dosa": "/images/dishes/Butter%20Plain%20Dosa.jpeg",
"dosa-rava-masala-dosa": "/images/dishes/Masala%20Dosa.jpeg",
"dosa-rava-butter-masala-dosa": "/images/dishes/Butter%20masala%20dosa.jpeg",
"dosa-rava-onion-plain-dosa": "/images/dishes/Plain%20Dosa.jpeg",
"dosa-rava-onion-butter-plain-dosa": "/images/dishes/Butter%20Plain%20Dosa.jpeg",
"dosa-rava-onion-butter-masala-dosa": "/images/dishes/Butter%20masala%20dosa.jpeg",
"dosa-rava-onion-masala-dosa": "/images/dishes/Masala%20Dosa.jpeg",
"dosa-rava-ghee-plain-dosa": "/images/dishes/Ghee%20Plain%20Dosa.jpeg",
"dosa-rava-ghee-masala-dosa": "/images/dishes/Ghee%20Masala%20Dosa.jpeg",
"dosa-paper-butter-plain-dosa": "/images/dishes/Butter%20Plain%20Dosa.jpeg",
"dosa-paper-masala-dosa": "/images/dishes/Butter%20paper%20masala%20Dosa.jpg",
"dosa-paper-ghee-plain-dosa": "/images/dishes/Ghee%20Plain%20Dosa.jpeg",
"dosa-paper-ghee-masala-dosa": "/images/dishes/Ghee%20Masala%20Dosa.jpeg",
"salad-raita-mix-raita": "/images/dishes/Curd%20Plate%20Mix%20Raita.jpeg",
"breads-missi-butter-roti": "/images/dishes/Butter%20Roti.jpeg",
"breads-roti-ki-tokri-family": "/images/dishes/Roti%20Ki%20Tokri.jpeg",
"punjabi-dum-aloo-kashmiri-sweet": "/images/dishes/Dum%20Aloo.jpeg",
"special-vegetables-kaju-paneer-masala": "/images/dishes/Paneer%20Masala.jpeg",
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
