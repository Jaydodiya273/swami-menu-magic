import { Link } from "@tanstack/react-router";
import { MapPin, Phone, Mail, MessageCircle } from "lucide-react";
import { hotel, telUrl, whatsappUrl } from "@/data/hotel";

export function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-border bg-secondary/60">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:grid-cols-2 lg:grid-cols-3">
        <div>
          <h3 className="text-lg text-primary">{hotel.name}</h3>
          <div className="gold-rule my-3" />
          <p className="text-sm text-muted-foreground">{hotel.tagline}</p>
        </div>

        <div className="space-y-2 text-sm">
          <h4 className="text-base text-primary">Contact</h4>
          <a className="flex items-center gap-2 hover:text-primary" href={telUrl}>
            <Phone className="size-4" /> {hotel.phone}
          </a>
          <a
            className="flex items-center gap-2 hover:text-primary"
            href={whatsappUrl(`Hello ${hotel.name}, I would like to enquire.`)}
            target="_blank"
            rel="noreferrer"
          >
            <MessageCircle className="size-4" /> WhatsApp
          </a>
          <a className="flex items-center gap-2 hover:text-primary" href={`mailto:${hotel.email}`}>
            <Mail className="size-4" /> {hotel.email}
          </a>
          <p className="flex items-start gap-2 text-muted-foreground">
            <MapPin className="mt-0.5 size-4 shrink-0" />
            <span>{hotel.addressLines.join(", ")}</span>
          </p>
        </div>

        <div className="space-y-2 text-sm">
          <h4 className="text-base text-primary">Explore</h4>
          <div className="flex flex-col gap-1">
            <Link to="/menu" className="hover:text-primary">Digital Menu</Link>
            <Link to="/rooms" className="hover:text-primary">Rooms</Link>
            <Link to="/gallery" className="hover:text-primary">Gallery</Link>
            <Link to="/location" className="hover:text-primary">Location</Link>
            <Link to="/contact" className="hover:text-primary">Contact</Link>
          </div>
        </div>
      </div>
      <div className="border-t border-border px-4 py-4 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} {hotel.name}. Photographs shown are
        placeholder images and will be replaced with the hotel's own photos.
      </div>
    </footer>
  );
}
