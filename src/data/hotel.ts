/**
 * ============================================================
 * HOTEL INFORMATION — EDIT EVERYTHING ABOUT THE HOTEL HERE
 * ============================================================
 * Phone number, WhatsApp number, email, address, opening hours
 * and the Google Maps link all live in this one file.
 * Change a value here and it updates across the whole website.
 */

export const hotel = {
  name: "Hotel Swami Madras",
  shortName: "Swami Madras",
  established: 1940,
  tagline: "Shirdi's oldest Madras kitchen — serving pilgrims since 1940",
  city: "Shirdi, Maharashtra",
  trust: "Shri Sai Bhagavathi Pratishthan, Shirdi",
  trustUrl: "https://www.saibhagvati.org",

  // --- CONTACT (replace the placeholders with real details) ---
  phone: "+91 00000 00000", // shown on the website
  phoneDial: "+910000000000", // used by the Call button (no spaces)
  whatsapp: "910000000000", // country code + number, digits only
  email: "info@example.com", // placeholder

  // --- ADDRESS ---
  addressLines: [
    "Hotel Swami Madras",
    "Pimpalwadi Road",
    "Shirdi – 423109",
    "Maharashtra, India",
  ],

  // --- OPENING HOURS ---
  hours: [
    { label: "Restaurant", value: "6:00 AM – 11:00 PM (daily)" },
    { label: "Breakfast", value: "6:00 AM – 11:30 AM" },
    { label: "Lunch & Dinner", value: "11:30 AM – 11:00 PM" },
  ],

  // --- GOOGLE MAPS ---
  mapQuery: "Hotel Swami Madras, Pimpalwadi Road, Shirdi 423109",
} as const;

export const mapEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(
  hotel.mapQuery,
)}&output=embed`;

export const mapDirectionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
  hotel.mapQuery,
)}`;

export const telUrl = `tel:${hotel.phoneDial}`;

export function whatsappUrl(message: string) {
  return `https://wa.me/${hotel.whatsapp}?text=${encodeURIComponent(message)}`;
}

/** Short intro paragraphs — editable copy. */
export const hotelIntro =
  "Since 1940, Hotel Swami Madras has been feeding Shirdi. Three generations at the same Pimpalwadi Road address, the same copper-bottomed vessels, the same stone-ground batter rested overnight — and a pure vegetarian kitchen that has never served anything but food made fresh that morning. Pilgrims call it the oldest Madras kitchen in town; we simply call it home.";

export const heritageStats = [
  { value: "1940", label: "Serving Shirdi since" },
  { value: "85+", label: "Years at Pimpalwadi Road" },
  { value: "260+", label: "Dishes on the menu" },
  { value: "2,500", label: "Fed daily through Annadhan" },
];

export const highlights = [
  {
    title: "The Oldest Madras Kitchen in Shirdi",
    text: "Opened in 1940 and run by the same family ever since — the recipes have not changed, and neither has the address.",
  },
  {
    title: "Stone-Ground, Never Rushed",
    text: "Dosa and idli batter ground and rested overnight, chutneys pounded fresh each morning, filter coffee decoction brewed the old way.",
  },
  {
    title: "Pure Vegetarian, Always",
    text: "Not a single non-vegetarian dish has ever left this kitchen. Satvik, temple-friendly food for every pilgrim.",
  },
  {
    title: "Annadhan Seva",
    text: "Through Shri Sai Bhagavathi Pratishthan we serve annadhan to around 2,500 people on an average day.",
  },
];
