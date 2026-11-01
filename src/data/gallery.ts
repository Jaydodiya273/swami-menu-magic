/**
 * GALLERY — real hotel photographs plus real dish photos from the menu.
 * Replace or add more of the hotel's own photographs here.
 *
 * The shared mapping in `src/data/dish-images.ts` points several of these
 * dishes at retired Lovable asset URLs (`/__l5e/...`) that no longer resolve,
 * so dish photos are referenced directly from `public/images/dishes/` here.
 * The two hotel photographs live in `public/images/restaurant/`.
 */

/** Real dish photo from the hotel's own files in public/images/dishes/. */
const dish = (file: string): string =>
  `/images/dishes/${encodeURIComponent(file)}`;

export type GalleryItem = {
  src: string;
  alt: string;
  group: "Restaurant" | "Food" | "Reception";
};

export const galleryItems: GalleryItem[] = [
  {
    src: "/images/restaurant/hotel-swami-madras-entrance.jpg",
    alt: "Entrance and dining hall of Hotel Swami Madras, Shirdi",
    group: "Restaurant",
  },
  {
    src: "/images/restaurant/hotel-swami-madras-storefront.jpg",
    alt: "Hotel Swami Madras storefront on Pimpalwadi Road, Shirdi",
    group: "Reception",
  },
  {
    src: dish("Idli Sambar.jpeg"),
    alt: "Soft idli with sambar at Hotel Swami Madras",
    group: "Food",
  },
  {
    src: dish("Butter masala dosa.jpeg"),
    alt: "Crisp butter masala dosa with chutney",
    group: "Food",
  },
  {
    src: dish("Double Idli Wada.jpeg"),
    alt: "Idli and wada combo plate",
    group: "Food",
  },
  {
    src: dish("Idli Fry.jpeg"),
    alt: "Idli fry at Hotel Swami Madras",
    group: "Food",
  },
  {
    src: dish("Masala Dosa.jpeg"),
    alt: "Masala dosa served at Hotel Swami Madras",
    group: "Food",
  },
  {
    src: dish("Ghee Masala Dosa.jpeg"),
    alt: "Ghee masala dosa at Hotel Swami Madras",
    group: "Food",
  },
  {
    src: dish("Medu Wada.jpeg"),
    alt: "Golden medu wada at Hotel Swami Madras",
    group: "Food",
  },
  {
    src: dish("Chole Bhatura.jpeg"),
    alt: "Chole bhatura at Hotel Swami Madras",
    group: "Food",
  },
  {
    src: dish("Paneer Butter Masala.jpeg"),
    alt: "Paneer butter masala at Hotel Swami Madras",
    group: "Food",
  },
  {
    src: dish("Tea.jpeg"),
    alt: "Tea served at Hotel Swami Madras",
    group: "Food",
  },
];
