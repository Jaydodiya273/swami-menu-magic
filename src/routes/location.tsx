import { createFileRoute } from "@tanstack/react-router";
import { Navigation } from "lucide-react";
import { hotel, mapEmbedUrl, mapDirectionsUrl } from "@/data/hotel";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/location")({
  head: () => ({
    meta: [
      { title: "Location & Directions — Swami Madras Hotel, Shirdi" },
      {
        name: "description",
        content:
          "Find Swami Madras Hotel in Shirdi, Maharashtra. View the map and get driving directions.",
      },
      { property: "og:title", content: "Location — Swami Madras Hotel, Shirdi" },
      {
        property: "og:description",
        content: "Map and directions to Swami Madras Hotel in Shirdi.",
      },
    ],
  }),
  component: LocationPage,
});

function LocationPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="text-4xl text-primary">Location</h1>
      <div className="gold-rule my-4" />

      <div className="grid gap-8 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <h2 className="text-xl text-primary">Address</h2>
          <address className="mt-2 not-italic text-muted-foreground">
            {hotel.addressLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </address>
          <p className="mt-2 text-xs text-muted-foreground">
            [Address is a placeholder — replace it with the exact address.]
          </p>
          <Button asChild className="mt-5">
            <a href={mapDirectionsUrl} target="_blank" rel="noreferrer">
              <Navigation className="size-4" /> Get Directions
            </a>
          </Button>
        </div>

        <div className="overflow-hidden rounded-2xl border border-border shadow-[var(--shadow-soft)]">
          <iframe
            title="Map showing the hotel location"
            src={mapEmbedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-[360px] w-full sm:h-[420px]"
          />
        </div>
      </div>
    </div>
  );
}
