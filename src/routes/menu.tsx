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
    <div className="mx-auto max-w-6xl px-4 py-8">
      <div className="text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-gold">
          {hotel.name} · Since {hotel.established}
        </p>
        <h1 className="mt-2 font-display text-3xl text-primary sm:text-4xl">
          Our Menu
        </h1>
        <div className="gold-rule mx-auto my-3" />
        <p className="text-sm text-muted-foreground">
          Pure vegetarian kitchen · {menuItems.length} dishes · Prices in ₹
        </p>
        <p className="mt-2 text-xs text-muted-foreground">
          Dish photographs are Creative Commons / public-domain images from
          Openverse and Wikimedia Commons, shown for reference.
        </p>

      </div>


      <div className="mt-6">
        <MenuBrowser />
      </div>
    </div>
  );
}
