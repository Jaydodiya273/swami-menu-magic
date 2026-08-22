# Hotel Swami Madras — rebrand, drop rooms, richer menu

## 1. Rename everywhere
Change the name to **Hotel Swami Madras** across the site (header, footer, page titles, SEO meta, WhatsApp message templates, address block). Single source: `src/data/hotel.ts`.

## 2. Heritage positioning — "oldest in Shirdi, since 1940"
- New tagline and hero copy built around the 1940 heritage, e.g.
  "Serving Shirdi since 1940 — the town's oldest Madras kitchen."
- Add an "Est. 1940" gold seal/badge in the hero and header.
- Homepage gains a heritage strip: 85+ years, 3 generations, pure vegetarian, steps from Sai Baba Temple.
- About page reworked around the 1940 story (placeholder text you can refine with real family history).

## 3. Remove rooms completely
Delete the Rooms page, its data file, room photos, and every nav/footer/home link to it. The site becomes a pure restaurant site: Home, About, Menu, Gallery, Location, Contact.

## 4. A distinct image for every dish
Generate an individual photo for each dish in the menu and wire it into `src/data/menu.ts` so no two dishes share a picture. Fallback-by-category logic stays for dishes you add later without a photo.

Note: the menu currently has 16 sample dishes because the 260-dish menu file never arrived. I will produce unique images for these and keep the "one image per dish" structure ready — send the real menu list and I will extend it.

## 5. Make it feel "crazy" premium
- Cinematic hero: full-bleed image, slow zoom, gold-foil headline, grain/vignette texture.
- Scroll-reveal animations, gold hairline dividers, marquee of signature dishes.
- Bolder typography scale, brown/cream/gold/dark-green palette pushed harder (deep brown sections, gold accents).
- Sticky mobile call/WhatsApp bar.
- Menu page: elevated dish cards with image, hover lift, and a refined detail popup.

## Technical notes
- Name/tagline/heritage year live in `src/data/hotel.ts`; menu in `src/data/menu.ts`.
- Delete `src/routes/rooms.tsx`, `src/data/rooms.ts`, `src/assets/room-*.jpg`; clean references in `SiteHeader`, `SiteFooter`, `index.tsx`, `gallery.ts`.
- New animation utilities and tokens added to `src/styles.css` (no hardcoded colors in components).
- Per-route `head()` metadata updated to the new brand name.
