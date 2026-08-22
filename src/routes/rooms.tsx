import { createFileRoute } from "@tanstack/react-router";
import { Phone, MessageCircle, Check } from "lucide-react";
import { rooms } from "@/data/rooms";
import { hotel, telUrl, whatsappUrl } from "@/data/hotel";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/rooms")({
  head: () => ({
    meta: [
      { title: "Rooms — Swami Madras Hotel, Shirdi" },
      {
        name: "description",
        content:
          "Clean, comfortable AC and family rooms at Swami Madras Hotel, Shirdi. Enquire by phone or WhatsApp for availability and tariff.",
      },
      { property: "og:title", content: "Rooms — Swami Madras Hotel, Shirdi" },
      {
        property: "og:description",
        content: "AC and family rooms for pilgrims and travellers in Shirdi.",
      },
    ],
  }),
  component: RoomsPage,
});

function RoomsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="text-4xl text-primary">Our Rooms</h1>
      <div className="gold-rule my-4" />
      <p className="max-w-2xl text-muted-foreground">
        Online booking is not available yet. Please call or send a WhatsApp
        message and our reception will confirm availability and tariff.
      </p>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {rooms.map((room) => (
          <article key={room.id} className="surface-card overflow-hidden rounded-2xl">
            <img
              src={room.image}
              alt={`${room.name} (placeholder image)`}
              loading="lazy"
              width={1200}
              height={800}
              className="h-56 w-full object-cover"
            />
            <div className="p-6">
              <h2 className="text-2xl text-primary">{room.name}</h2>
              <p className="mt-2 text-sm text-muted-foreground">{room.description}</p>

              <ul className="mt-4 grid grid-cols-2 gap-2 text-sm">
                {room.facilities.map((f) => (
                  <li key={f} className="flex items-center gap-2">
                    <Check className="size-4 text-veg" /> {f}
                  </li>
                ))}
              </ul>

              <p className="mt-5 font-display text-xl text-primary">
                {room.price || "Contact for price"}
              </p>

              <div className="mt-4 flex flex-wrap gap-3">
                <Button asChild>
                  <a href={telUrl}>
                    <Phone className="size-4" /> Call
                  </a>
                </Button>
                <Button asChild variant="outline">
                  <a
                    href={whatsappUrl(
                      `Hello ${hotel.name}, I would like to enquire about the ${room.name}.`,
                    )}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <MessageCircle className="size-4" /> WhatsApp Enquiry
                  </a>
                </Button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
