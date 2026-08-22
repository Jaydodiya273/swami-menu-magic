/**
 * GALLERY — add or replace photos here.
 * Note: the current images are stock/AI placeholders, not photographs
 * of the hotel. Replace the files in src/assets/ with real photos.
 */
import hero from "@/assets/hero.jpg";
import reception from "@/assets/reception.jpg";
import roomDeluxe from "@/assets/room-deluxe.jpg";
import roomFamily from "@/assets/room-family.jpg";
import dosa from "@/assets/food-dosa.jpg";
import idli from "@/assets/food-idli.jpg";
import thali from "@/assets/food-thali.jpg";
import coffee from "@/assets/food-coffee.jpg";

export type GalleryItem = {
  src: string;
  alt: string;
  group: "Restaurant" | "Rooms" | "Food" | "Reception";
};

export const galleryItems: GalleryItem[] = [
  { src: hero, alt: "Restaurant dining area (placeholder image)", group: "Restaurant" },
  { src: reception, alt: "Hotel reception (placeholder image)", group: "Reception" },
  { src: roomDeluxe, alt: "Deluxe AC room (placeholder image)", group: "Rooms" },
  { src: roomFamily, alt: "Family room (placeholder image)", group: "Rooms" },
  { src: thali, alt: "South Indian meals thali (placeholder image)", group: "Food" },
  { src: dosa, alt: "Dosa served with chutney (placeholder image)", group: "Food" },
  { src: idli, alt: "Idli with sambar (placeholder image)", group: "Food" },
  { src: coffee, alt: "Filter coffee (placeholder image)", group: "Food" },
];
