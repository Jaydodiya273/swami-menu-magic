import { createFileRoute, Link } from "@tanstack/react-router";
import { Phone, UtensilsCrossed, BedDouble } from "lucide-react";
import heroImg from "@/assets/hero.jpg";
import thali from "@/assets/food-thali.jpg";
import { Button } from "@/components/ui/button";
import { hotel, hotelIntro, highlights, telUrl } from "@/data/hotel";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Swami Madras Hotel, Shirdi — South Indian Food & Rooms" },
      {
        name: "description",
        content:
          "Pure vegetarian South Indian restaurant and comfortable rooms in Shirdi. View our digital menu, rooms and contact details.",
      },
      { property: "og:title", content: "Swami Madras Hotel, Shirdi" },
      {
        property: "og:description",
        content:
          "Pure vegetarian South Indian restaurant and comfortable rooms in Shirdi.",
      },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <div>
      {/* HERO */}
      <section className="relative">
        <img
          src={heroImg}
          alt="Restaurant dining area (placeholder image)"
          width={1920}
          height={1280}
          className="h-[70vh] min-h-[420px] w-full object-cover"
        />
        <div className="absolute inset-0 bg-foreground/55" />
        <div className="absolute inset-0 flex items-center">
          <div className="fade-up mx-auto w-full max-w-6xl px-4 text-background">
            <p className="text-xs uppercase tracking-[0.35em] text-gold">
              {hotel.city}
            </p>
            <h1 className="mt-3 max-w-2xl text-4xl leading-tight sm:text-5xl lg:text-6xl">
              {hotel.name}
            </h1>
            <div className="gold-rule my-4" />
            <p className="max-w-xl text-base text-background/90 sm:text-lg">
              {hotel.tagline}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link to="/menu">
                  <UtensilsCrossed className="size-4" /> View Menu
                </Link>
              </Button>
              <Button asChild size="lg" variant="secondary">
                <Link to="/rooms">
                  <BedDouble className="size-4" /> View Rooms
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <a href={telUrl}>
                  <Phone className="size-4" /> Contact
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl text-primary">A warm welcome in Shirdi</h2>
            <div className="gold-rule my-4" />
            <p className="text-muted-foreground">{hotelIntro}</p>
            <Button asChild variant="outline" className="mt-6">
              <Link to="/about">Read more about us</Link>
            </Button>
          </div>
          <img
            src={thali}
            alt="South Indian meals thali (placeholder image)"
            loading="lazy"
            width={900}
            height={700}
            className="rounded-2xl object-cover shadow-[var(--shadow-lift)]"
          />
        </div>
      </section>

      {/* HIGHLIGHTS */}
      <section className="bg-secondary/50 py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-center text-3xl text-primary">Hotel Highlights</h2>
          <div className="gold-rule mx-auto my-4" />
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {highlights.map((h) => (
              <div key={h.title} className="surface-card rounded-xl p-6">
                <h3 className="text-lg text-primary">{h.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{h.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
