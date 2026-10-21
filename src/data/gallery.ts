/**
 * GALLERY — real hotel photographs plus dish photos from the menu.
 * Replace or add more of the hotel's own photographs here.
 */
import dining from "@/assets/swami-madras-dining.png.asset.json";
import storefront from "@/assets/swami-madras-storefront.png.asset.json";
import generatedDishes from "./dish-images.generated.json";

const dishes = generatedDishes as Record<string, string>;

/** Generated dish photo by menu id; safe fallback if an id is ever missing. */
const dish = (id: string): string => dishes[id] ?? dishes["dosa-plain-dosa"] ?? "";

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
    src: dishes["south-indian-idli-sambar"],
    alt: "Soft idli with sambar at Hotel Swami Madras",
    group: "Food",
  },
  {
    src: dishes["dosa-masala-dosa"],
    alt: "Crisp masala dosa with chutney and sambar",
    group: "Food",
  },
  {
    src: dishes["south-indian-medu-wada"],
    alt: "Medu wada with sambar and chutney",
    group: "Food",
  },
  {
    src: dishes["south-indian-double-idli-wada"],
    alt: "Idli and wada combo plate",
    group: "Food",
  },
];
