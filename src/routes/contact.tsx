import { createFileRoute } from "@tanstack/react-router";
import { Phone, MessageCircle, Mail, MapPin, Clock } from "lucide-react";
import { hotel, telUrl, whatsappUrl, mapDirectionsUrl } from "@/data/hotel";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Hotel Swami Madras, Shirdi" },
      {
        name: "description",
        content:
          "Contact Hotel Swami Madras, Shirdi by phone, WhatsApp or email. Address and opening hours.",
      },
      { property: "og:title", content: "Contact Hotel Swami Madras, Shirdi" },
      {
        property: "og:description",
        content: "Phone, WhatsApp, email, address and opening hours.",
      },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <h1 className="text-4xl text-primary">Contact Us</h1>
      <div className="gold-rule my-4" />

      <div className="grid gap-6 sm:grid-cols-2">
        <div className="surface-card rounded-2xl p-6">
          <h2 className="text-xl text-primary">Reach us</h2>
          <div className="mt-4 space-y-3 text-sm">
            <a href={telUrl} className="flex items-center gap-3 hover:text-primary">
              <Phone className="size-4" /> {hotel.phone}
            </a>
            <a
              href={whatsappUrl(`Hello ${hotel.name}, I have an enquiry.`)}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 hover:text-primary"
            >
              <MessageCircle className="size-4" /> WhatsApp us
            </a>
            <a href={`mailto:${hotel.email}`} className="flex items-center gap-3 hover:text-primary">
              <Mail className="size-4" /> {hotel.email}
            </a>
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button asChild>
              <a href={telUrl}>
                <Phone className="size-4" /> Call now
              </a>
            </Button>
            <Button asChild variant="outline">
              <a
                href={whatsappUrl(`Hello ${hotel.name}, I have an enquiry.`)}
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle className="size-4" /> WhatsApp
              </a>
            </Button>
          </div>
        </div>

        <div className="surface-card rounded-2xl p-6">
          <h2 className="text-xl text-primary">Address</h2>
          <address className="mt-3 flex gap-3 not-italic text-sm text-muted-foreground">
            <MapPin className="mt-0.5 size-4 shrink-0" />
            <span>
              {hotel.addressLines.map((l) => (
                <span key={l} className="block">
                  {l}
                </span>
              ))}
            </span>
          </address>
          <Button asChild variant="outline" className="mt-4">
            <a href={mapDirectionsUrl} target="_blank" rel="noreferrer">
              Get Directions
            </a>
          </Button>
        </div>

        <div className="surface-card rounded-2xl p-6 sm:col-span-2">
          <h2 className="flex items-center gap-2 text-xl text-primary">
            <Clock className="size-5" /> Opening Hours
          </h2>
          <dl className="mt-4 grid gap-3 sm:grid-cols-3">
            {hotel.hours.map((h) => (
              <div key={h.label}>
                <dt className="text-sm font-semibold">{h.label}</dt>
                <dd className="text-sm text-muted-foreground">{h.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  );
}
