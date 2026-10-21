/**
 * GALLERY — real hotel photographs plus real dish photos from the menu.
 * Replace or add more of the hotel's own photographs here.
 */
import dining from "@/assets/swami-madras-dining.png.asset.json";
import storefront from "@/assets/swami-madras-storefront.png.asset.json";
import { dishImages } from "./dish-images";

/** Real dish photo by menu id (photos uploaded by the hotel). */
const real = (id: string): string => dishImages[id] ?? "";

export type GalleryItem = {
  src: string;
  alt: string;
  group: "Restaurant" | "Food" | "Reception";
};

export const galleryItems: GalleryItem[] = [
  {
    src: dining.url,
    alt: "Entrance and dining hall of Hotel Swami Madras, Shirdi",
    group: "Restaurant",
  },
  {
    src: storefront.url,
    alt: "Hotel Swami Madras storefront on Pimpalwadi Road, Shirdi",
    group: "Reception",
  },
  {
    src: dishImages["south-indian-idli-sambar"],
    alt: "Soft idli with sambar at Hotel Swami Madras",
    group: "Food",
  },
  {
    src: dishImages["dosa-butter-masala-dosa"],
    alt: "Crisp butter masala dosa with chutney",
    group: "Food",
  },
  {
    src: dishImages["south-indian-double-idli-wada"],
    alt: "Idli and wada combo plate",
    group: "Food",
  },
  {
    src: dishImages["south-indian-idli-fry"],
    alt: "Idli fry at Hotel Swami Madras",
    group: "Food",
  },
];
