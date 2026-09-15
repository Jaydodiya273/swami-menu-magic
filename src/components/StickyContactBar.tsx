import { Phone, MessageCircle, UtensilsCrossed } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { hotel, telUrl, whatsappUrl } from "@/data/hotel";

export function StickyContactBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-3 border-t border-gold/30 bg-primary/95 text-primary-foreground shadow-[0_-10px_30px_-20px_var(--color-foreground)] backdrop-blur-xl sm:hidden">
      <a
        href={telUrl}
        className="flex items-center justify-center gap-2 py-3.5 text-xs uppercase tracking-[0.1em]"
      >
        <Phone className="size-4" /> Call
      </a>
      <a
        href={whatsappUrl(`Hello ${hotel.name}, I would like to enquire.`)}
        target="_blank"
        rel="noreferrer"
        className="flex items-center justify-center gap-2 border-x border-primary-foreground/15 py-3.5 text-xs uppercase tracking-[0.1em]"
      >
        <MessageCircle className="size-4" /> WhatsApp
      </a>
      <Link
        to="/menu"
        className="flex items-center justify-center gap-2 py-3.5 text-xs uppercase tracking-[0.1em] text-gold"
      >
        <UtensilsCrossed className="size-4" /> Menu
      </Link>
    </div>
  );
}
