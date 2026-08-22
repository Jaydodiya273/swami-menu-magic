/**
 * ============================================================
 * HOTEL INFORMATION — EDIT EVERYTHING ABOUT THE HOTEL HERE
 * ============================================================
 * Phone number, WhatsApp number, email, address, opening hours
 * and the Google Maps link all live in this one file.
 * Change a value here and it updates across the whole website.
 */

export const hotel = {
  name: "Swami Madras Hotel",
  tagline: "Authentic South Indian Kitchen & Stay in Shirdi",
  city: "Shirdi, Maharashtra",

  // --- CONTACT (replace the placeholders with real details) ---
  phone: "+91 00000 00000", // shown on the website
  phoneDial: "+910000000000", // used by the Call button (no spaces)
  whatsapp: "910000000000", // country code + number, digits only
  email: "info@example.com", // placeholder

  // --- ADDRESS (placeholder — replace with the real address) ---
  addressLines: [
    "Swami Madras Hotel",
    "[Street / Landmark placeholder]",
    "Shirdi, Taluka Rahata, Dist. Ahmednagar",
    "Maharashtra 423109, India",
  ],

  // --- OPENING HOURS ---
  hours: [
    { label: "Restaurant", value: "6:00 AM – 11:00 PM (daily)" },
    { label: "Reception", value: "Open 24 hours" },
    { label: "Check-in / Check-out", value: "12:00 PM / 10:00 AM" },
  ],

  // --- GOOGLE MAPS ---
  // Replace the query with your exact address or Plus Code.
  mapQuery: "Swami Madras Hotel, Shirdi, Maharashtra",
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

/** Short intro paragraphs — editable placeholder copy. */
export const hotelIntro =
  "Swami Madras Hotel welcomes pilgrims and travellers to Shirdi with freshly prepared South Indian vegetarian food and simple, comfortable rooms. [Editable placeholder — add your own introduction here.]";

export const highlights = [
  {
    title: "Pure Vegetarian Kitchen",
    text: "South Indian favourites prepared fresh through the day. [Editable placeholder]",
  },
  {
    title: "Comfortable Rooms",
    text: "Clean, well-kept rooms for families and pilgrims. [Editable placeholder]",
  },
  {
    title: "Close to Sai Baba Temple",
    text: "Convenient for darshan and early morning visits. [Editable placeholder]",
  },
  {
    title: "Warm Hospitality",
    text: "Friendly service and 24-hour reception assistance. [Editable placeholder]",
  },
];
