import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { galleryItems } from "@/data/gallery";
import { Lightbox } from "@/components/Lightbox";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery — Hotel Swami Madras, Shirdi" },
      {
        name: "description",
        content:
          "Photo gallery of Hotel Swami Madras, Shirdi: restaurant, reception and South Indian food.",
      },
      { property: "og:title", content: "Gallery — Hotel Swami Madras" },
      {
        property: "og:description",
        content: "Restaurant, reception and food photos.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: GalleryPage,
});

const groups = ["All", "Restaurant", "Food", "Reception"] as const;

function GalleryPage() {
  const [group, setGroup] = useState<(typeof groups)[number]>("All");
  const [index, setIndex] = useState<number | null>(null);

  const items = galleryItems.filter((i) => group === "All" || i.group === group);

  return (
    <div>
      <section className="bg-primary px-5 py-16 text-center text-primary-foreground sm:py-20"><p className="editorial-kicker">A glimpse inside</p><h1 className="mt-4 font-display text-5xl sm:text-7xl">Gallery</h1><p className="mx-auto mt-5 max-w-lg text-sm text-primary-foreground/70">
        These are placeholder images and not actual photographs of the hotel.
      </p></section>
      <div className="mx-auto max-w-7xl px-4 py-10 lg:px-8">

      <div className="flex flex-wrap justify-center gap-2">
        {groups.map((g) => (
          <button
            key={g}
            type="button"
            onClick={() => setGroup(g)}
            className={
              "shrink-0 rounded-sm border px-4 py-2 text-xs uppercase tracking-[0.1em] transition-colors " +
              (group === g
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-card text-foreground/80 hover:bg-accent")
            }
          >
            {g}
          </button>
        ))}
      </div>

      <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {items.map((item, i) => (
          <button
            key={item.src + i}
            type="button"
            onClick={() => setIndex(i)}
            className="group overflow-hidden rounded-sm"
          >
            <img
              src={item.src}
              alt={item.alt}
              loading="lazy"
              width={1200}
              height={800}
              className="h-40 w-full object-cover transition-transform duration-700 group-hover:scale-105 sm:h-64"
            />
          </button>
        ))}
      </div>

      <Lightbox items={items} index={index} onClose={() => setIndex(null)} onNavigate={setIndex} />
      </div>
    </div>
  );
}
