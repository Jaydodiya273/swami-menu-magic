import { createFileRoute } from "@tanstack/react-router";
import { MenuBrowser } from "@/components/MenuBrowser";
import { hotel } from "@/data/hotel";

export const Route = createFileRoute("/menu")({
  head: () => ({
    meta: [
      { title: "Digital Menu — Swami Madras Hotel, Shirdi" },
      {
        name: "description",
        content:
          "Browse the full pure-vegetarian South Indian menu at Swami Madras Hotel, Shirdi. Search dishes, filter by category and view prices.",
      },
      { property: "og:title", content: "Digital Menu — Swami Madras Hotel" },
      {
        property: "og:description",
        content:
          "Search and browse our South Indian dishes, categories and prices.",
      },
    ],
  }),
  component: MenuPage,
});

function MenuPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <div className="text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
          {hotel.name}
        </p>
        <h1 className="mt-2 text-3xl text-primary sm:text-4xl">Our Menu</h1>
        <div className="gold-rule mx-auto my-3" />
        <p className="text-sm text-muted-foreground">
          Pure vegetarian kitchen · Prices in ₹, inclusive of taxes unless
          stated otherwise
        </p>
      </div>

      <div className="mt-6">
        <MenuBrowser />
      </div>
    </div>
  );
}
