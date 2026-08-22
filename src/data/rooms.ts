/**
 * ROOMS — edit room types, facilities, prices and photos here.
 * Replace the imported images in src/assets/ with real room photos
 * (keep the same file names and nothing else needs to change).
 */
import roomDeluxe from "@/assets/room-deluxe.jpg";
import roomFamily from "@/assets/room-family.jpg";

export type Room = {
  id: string;
  name: string;
  image: string;
  description: string;
  facilities: string[];
  /** Put a price like "₹1,500 / night", or leave empty to show "Contact for price". */
  price: string;
};

export const rooms: Room[] = [
  {
    id: "deluxe-ac",
    name: "Deluxe AC Room",
    image: roomDeluxe,
    description:
      "A comfortable double room for couples and small families. [Editable placeholder description]",
    facilities: [
      "Double bed",
      "Air conditioning",
      "Attached bathroom",
      "Hot water",
      "TV",
      "Free Wi-Fi",
    ],
    price: "",
  },
  {
    id: "family",
    name: "Family Room",
    image: roomFamily,
    description:
      "Spacious room with multiple beds, suited for families travelling together. [Editable placeholder description]",
    facilities: [
      "Multiple beds",
      "Air conditioning",
      "Attached bathroom",
      "Hot water",
      "TV",
      "Free Wi-Fi",
    ],
    price: "",
  },
];
