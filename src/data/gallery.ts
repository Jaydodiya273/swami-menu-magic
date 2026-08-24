/**
 * GALLERY — add or replace photos here.
 * Replace the files in src/assets/ with the hotel's own photographs.
 */
import hero from "@/assets/hero.jpg";
import reception from "@/assets/reception.jpg";
import dosa from "@/assets/food-dosa.jpg";
import idli from "@/assets/food-idli.jpg";
import thali from "@/assets/food-thali.jpg";
import coffee from "@/assets/food-coffee.jpg";

export type GalleryItem = {
  src: string;
  alt: string;
  group: "Restaurant" | "Food" | "Reception";
};

export const galleryItems: GalleryItem[] = [
  { src: hero, alt: "Dining hall at Hotel Swami Madras, Shirdi", group: "Restaurant" },
  { src: reception, alt: "Entrance and counter at Hotel Swami Madras", group: "Reception" },
  { src: thali, alt: "South Indian thali served on a banana leaf", group: "Food" },
  { src: dosa, alt: "Crisp dosa with chutney and sambar", group: "Food" },
  { src: idli, alt: "Soft idli with sambar", group: "Food" },
  { src: coffee, alt: "South Indian filter coffee", group: "Food" },
];
