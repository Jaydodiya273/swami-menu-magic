import { Link } from "@tanstack/react-router";
import { MapPin, Phone, Mail, MessageCircle } from "lucide-react";
import { hotel, telUrl, whatsappUrl } from "@/data/hotel";

export function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-gold/25 bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-14 sm:grid-cols-2 lg:grid-cols-3">
        <div>
          <h3 className="font-display text-2xl text-gold">{hotel.name}</h3>
          <p className="mt-1 text-xs uppercase tracking-[0.25em] text-primary-foreground/70">
            Est. {hotel.established} · Shirdi
          </p>
          <div className="gold-rule my-4" />
          <p className="text-sm text-primary-foreground/80">{hotel.tagline}</p>
          <p className="mt-4 text-xs text-primary-foreground/70">
            A kitchen of {hotel.trust} —{" "}
            <a
              className="underline decoration-gold/60 underline-offset-4 hover:text-gold"
              href={hotel.trustUrl}
              target="_blank"
              rel="noreferrer"
            >
              saibhagvati.org
            </a>
          </p>
        </div>

        <div className="space-y-2 text-sm">
          <h4 className="font-display text-lg text-gold">Contact</h4>
          <a className="flex items-center gap-2 hover:text-gold" href={telUrl}>
            <Phone className="size-4" /> {hotel.phone}
          </a>
          <a
            className="flex items-center gap-2 hover:text-gold"
            href={whatsappUrl(`Hello ${hotel.name}, I would like to enquire.`)}
            target="_blank"
            rel="noreferrer"
          >
            <MessageCircle className="size-4" /> WhatsApp
          </a>
          <a className="flex items-center gap-2 hover:text-gold" href={`mailto:${hotel.email}`}>
            <Mail className="size-4" /> {hotel.email}
          </a>
          <p className="flex items-start gap-2 text-primary-foreground/80">
            <MapPin className="mt-0.5 size-4 shrink-0" />
            <span>{hotel.addressLines.join(", ")}</span>
          </p>
        </div>

        <div className="space-y-2 text-sm">
          <h4 className="font-display text-lg text-gold">Explore</h4>
          <div className="flex flex-col gap-1">
            <Link to="/menu" className="hover:text-gold">Digital Menu</Link>
            <Link to="/about" className="hover:text-gold">Our Story</Link>
            <Link to="/gallery" className="hover:text-gold">Gallery</Link>
            <Link to="/location" className="hover:text-gold">Location</Link>
            <Link to="/contact" className="hover:text-gold">Contact</Link>
          </div>
        </div>
      </div>
      <div className="border-t border-primary-foreground/15 px-4 py-4 pb-20 text-center text-xs text-primary-foreground/70 sm:pb-4">
        © {new Date().getFullYear()} {hotel.name}, Pimpalwadi Road, Shirdi.
      </div>
    </footer>
  );
}
