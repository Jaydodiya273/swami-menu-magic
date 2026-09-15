import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu as MenuIcon, X, Phone } from "lucide-react";
import { hotel, telUrl } from "@/data/hotel";
import { Button } from "@/components/ui/button";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/menu", label: "Menu" },
  { to: "/gallery", label: "Gallery" },
  { to: "/location", label: "Location" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/95 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-5 py-4 lg:px-8">
        <Link to="/" className="flex flex-col leading-tight" onClick={() => setOpen(false)}>
          <span className="font-display text-xl leading-none text-primary sm:text-2xl">
            {hotel.name}
          </span>
          <span className="mt-1 text-[9px] uppercase tracking-[0.32em] text-gold">
            Shirdi · Est. {hotel.established}
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="nav-link px-3 py-2 text-[11px] uppercase tracking-[0.16em] text-foreground/70 transition-colors hover:text-primary"
              activeProps={{ className: "text-primary font-semibold" }}
              activeOptions={{ exact: l.to === "/" }}
            >
              {l.label}
            </Link>
          ))}
          <Button asChild size="sm" className="ml-2 uppercase tracking-[0.12em]">
            <a href={telUrl}>
              <Phone className="size-4" /> Call
            </a>
          </Button>
        </nav>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
          className="rounded-full border border-primary/30 p-2.5 text-primary lg:hidden"
        >
          {open ? <X className="size-5" /> : <MenuIcon className="size-5" />}
        </button>
      </div>

      {open && (
        <nav className="border-t border-border bg-background px-5 py-3 lg:hidden">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              onClick={() => setOpen(false)}
              className="block border-b border-border/60 px-1 py-3 text-sm uppercase tracking-[0.12em] text-foreground/85"
              activeProps={{ className: "text-primary font-semibold" }}
              activeOptions={{ exact: l.to === "/" }}
            >
              {l.label}
            </Link>
          ))}
          <Button asChild className="my-3 w-full">
            <a href={telUrl}>
              <Phone className="size-4" /> Call {hotel.phone}
            </a>
          </Button>
        </nav>
      )}
    </header>
  );
}
