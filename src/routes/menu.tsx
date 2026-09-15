import { createFileRoute } from "@tanstack/react-router";
import { MenuBrowser } from "@/components/MenuBrowser";
import { hotel } from "@/data/hotel";
import { menuItems } from "@/data/menu";


export const Route = createFileRoute("/menu")({
  head: () => ({
    meta: [
      { title: "Digital Menu — Hotel Swami Madras, Shirdi (260+ Dishes)" },
      {
        name: "description",
        content:
          "Browse the full pure-vegetarian menu at Hotel Swami Madras, Shirdi — 260+ South Indian, Punjabi, tandoor and Chinese dishes with photos and prices.",
      },
      { property: "og:title", content: "Digital Menu — Hotel Swami Madras" },
      {
        property: "og:description",
        content:
          "Search and browse 260+ pure vegetarian dishes, categories and prices.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: MenuPage,
});

function MenuPage() {
  return (
    <div>
      <section className="bg-primary px-5 py-16 text-center text-primary-foreground sm:py-20">
        <p className="editorial-kicker">
          {hotel.name} · Since {hotel.established}
        </p>
        <h1 className="mt-4 font-display text-5xl sm:text-7xl">
          The Menu
        </h1>
        <div className="gold-rule mx-auto my-3" />
        <p className="text-sm text-primary-foreground/70">
          Pure vegetarian kitchen · {menuItems.length} dishes · Prices in ₹
        </p>
      </section>
      <div className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
        <MenuBrowser />
      </div>
    </div>
  );
}
