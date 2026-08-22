import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { galleryItems } from "@/data/gallery";
import { Lightbox } from "@/components/Lightbox";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery — Swami Madras Hotel, Shirdi" },
      {
        name: "description",
        content:
          "Photo gallery of Swami Madras Hotel, Shirdi: restaurant, reception, rooms and South Indian food.",
      },
      { property: "og:title", content: "Gallery — Swami Madras Hotel" },
      {
        property: "og:description",
        content: "Restaurant, reception, rooms and food photos.",
      },
    ],
  }),
  component: GalleryPage,
});

const groups = ["All", "Restaurant", "Food", "Rooms", "Reception"] as const;

function GalleryPage() {
  const [group, setGroup] = useState<(typeof groups)[number]>("All");
  const [index, setIndex] = useState<number | null>(null);

  const items = galleryItems.filter((i) => group === "All" || i.group === group);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="text-4xl text-primary">Gallery</h1>
      <div className="gold-rule my-4" />
      <p className="text-sm text-muted-foreground">
        These are placeholder images and not actual photographs of the hotel.
      </p>

      <div className="no-scrollbar mt-6 flex gap-2 overflow-x-auto">
        {groups.map((g) => (
          <button
            key={g}
            type="button"
            onClick={() => setGroup(g)}
            className={
              "shrink-0 rounded-full border px-4 py-2 text-sm transition-colors " +
              (group === g
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-card text-foreground/80 hover:bg-accent")
            }
          >
            {g}
          </button>
        ))}
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {items.map((item, i) => (
          <button
            key={item.src + i}
            type="button"
            onClick={() => setIndex(i)}
            className="surface-card overflow-hidden rounded-xl"
          >
            <img
              src={item.src}
              alt={item.alt}
              loading="lazy"
              width={1200}
              height={800}
              className="h-36 w-full object-cover sm:h-48"
            />
          </button>
        ))}
      </div>

      <Lightbox items={items} index={index} onClose={() => setIndex(null)} onNavigate={setIndex} />
    </div>
  );
}
