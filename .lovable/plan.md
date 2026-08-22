# Hotel Swami Madras — real menu, rebrand, no rooms

## 1. Rename everywhere
Change the name to **Hotel Swami Madras** across the site (header, footer, page titles, SEO meta, WhatsApp messages). Address updated to Pimpalwadi Road, Shirdi – 423109, with the "Shri Sai Bhagavathi Pratishthan" trust line added to the footer/about.

## 2. Heritage positioning — oldest in Shirdi, since 1940
- Hero tagline built on the legacy, e.g. "Since 1940 — Shirdi's oldest Madras kitchen."
- Gold "Est. 1940" seal in the hero.
- Homepage heritage strip: 85+ years, pure vegetarian, Annadhan trust, steps from the Sai Baba temple.
- About page rewritten around the 1940 story and the Annadhan seva (2,500 people served on average, saibhagvati.org).

## 3. Remove rooms
Delete the Rooms page, its data, room photos, and every nav/footer/home link. Site becomes: Home, About, Menu, Gallery, Location, Contact.

## 4. Full menu from your PDF (~300 dishes)
Rebuild `src/data/menu.ts` from the menu card, with exact names and prices, organised into the card's own sections:
South Indian, Dosa Items, Uttappa, Pantry, Snacks, Hot Items, Cold Drinks & Lassi, Lunch & Dinner Thali, Koyale Ke Bhatti Se (rotis/naan), Rice & Biryani, Dal Items, Khana Khajana (Punjabi), Paneer Items, Special Hot Soup, Special Vegetables, Chinese Items, Chinese Dry, Desserts.

Menu page gets section jump-chips, search across all dishes, and price display; the "Special Shami Madras Veg" and thali items get highlighted as signature picks.

## 5. A unique photo for every dish
Generate an individual food photo for each of the ~300 dishes — no two dishes share an image. Because that is a large volume, it runs in batches (roughly 20–30 dishes per pass) across several turns, section by section, starting with South Indian, Dosa, Uttappa and Thali (the most-viewed), then working through the rest. I will report progress after each batch and keep the category fallback in place for anything not yet generated so the site always looks complete.

## 6. Crazy premium feel
- Cinematic hero with slow zoom, gold-foil headline, grain/vignette.
- Scroll-reveal animations, gold hairline dividers, signature-dish marquee.
- Deep brown / cream / gold / dark green pushed harder; bolder display type.
- Sticky mobile call + WhatsApp bar.
- Menu cards with photo, hover lift, and a refined dish popup.

## Technical notes
- Hotel details stay editable in `src/data/hotel.ts`; all dishes, prices, categories and image imports in `src/data/menu.ts`.
- Dish images saved to `src/assets/dishes/` and imported per dish.
- Delete `src/routes/rooms.tsx`, `src/data/rooms.ts`, `src/assets/room-*.jpg` and clean references in header, footer, home and gallery.
- Per-route `head()` metadata updated to the new brand name.
