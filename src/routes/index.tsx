import { createFileRoute, Link } from "@tanstack/react-router";
import { Phone, UtensilsCrossed, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  hotel,
  hotelIntro,
  highlights,
  heritageStats,
  telUrl,
} from "@/data/hotel";
import { menuItems, signatureDishIds, formatPrice } from "@/data/menu";
import { repairedImageFor } from "@/data/dish-photo-overrides";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Hotel Swami Madras, Shirdi — Since 1940, Pure Veg South Indian" },
      {
        name: "description",
        content:
          "Shirdi's oldest Madras kitchen, serving pure vegetarian South Indian food on Pimpalwadi Road since 1940. Browse 260+ dishes on our digital menu.",
      },
      { property: "og:title", content: "Hotel Swami Madras, Shirdi — Since 1940" },
      {
        property: "og:description",
        content:
          "Pure vegetarian South Indian kitchen in Shirdi, serving pilgrims since 1940.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

function Home() {
  const signatures = signatureDishIds
    .map((id) => menuItems.find((m) => m.id === id))
    .filter((m): m is NonNullable<typeof m> => Boolean(m));

  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden bg-primary lg:bg-transparent">
        {/**
         * Below lg the hero is stacked: the photo keeps its natural 4:3 ratio so
         * the whole HOTEL SWAMI MADRAS sign stays in frame, and the text sits
         * underneath it on the dark brown. From lg up it is the full-bleed hero.
         */}
        <img
          src="/images/restaurant/hotel-swami-madras-entrance.jpg"
          alt="The entrance of Hotel Swami Madras on Pimpalwadi Road, Shirdi"
          width={1000}
          height={753}
          className="aspect-[4/3] w-full object-cover object-center lg:aspect-auto lg:h-[86vh] lg:min-h-[520px] lg:ken-burns"
        />
        <div className="absolute inset-0 hero-veil hidden lg:block" />
        <div className="fade-up pt-8 pb-12 text-background lg:absolute lg:inset-0 lg:flex lg:items-center lg:pt-0 lg:pb-0">
          <div className="mx-auto w-full max-w-6xl px-4">
            <span className="est-seal">Est. {hotel.established}</span>
            <h1 className="mt-5 max-w-3xl font-display text-[2.6rem] leading-[1.05] sm:text-6xl lg:text-7xl">
              <span className="gold-text">Shirdi's oldest</span>
              <br />
              Madras kitchen.
            </h1>
            <div className="gold-rule my-5 w-24" />
            <p className="max-w-xl text-base text-background/90 sm:text-lg">
              Eighty-five years on Pimpalwadi Road. Freshly ground batters,
              wood-fired tempering, pure vegetarian — the way it has been since 1940.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link to="/menu">
                  <UtensilsCrossed className="size-4" /> View the Menu
                </Link>
              </Button>
              <Button asChild size="lg" variant="secondary">
                <Link to="/location">
                  <MapPin className="size-4" /> Find Us
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-background/80 bg-transparent text-background hover:bg-background/10 hover:text-background"
              >
                <a href={telUrl}>
                  <Phone className="size-4" /> Call
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* HERITAGE STRIP */}
      <section className="bg-primary text-primary-foreground">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-4 py-10 lg:grid-cols-4">
          {heritageStats.map((s) => (
            <div key={s.label} className="text-center">
              <p className="font-display text-3xl text-gold sm:text-4xl">{s.value}</p>
              <p className="mt-1 text-xs uppercase tracking-[0.18em] text-primary-foreground/75">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* INTRO */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-gold">Our story</p>
            <h2 className="mt-2 font-display text-3xl text-primary sm:text-4xl">
              Three generations, one address
            </h2>
            <div className="gold-rule my-4" />
            <p className="text-muted-foreground">{hotelIntro}</p>
            <Button asChild variant="outline" className="mt-6">
              <Link to="/about">Read our story</Link>
            </Button>
          </div>
          <img
            src="/images/restaurant/hotel-swami-madras-storefront.jpg"
            alt="The Hotel Swami Madras shopfront on Pimpalwadi Road, Shirdi"
            loading="lazy"
            width={300}
            height={225}
            className="mx-auto w-full max-w-md rounded-2xl object-cover shadow-[var(--shadow-lift)] lg:max-w-sm"
          />
        </div>
      </section>

      {/* SIGNATURE DISHES */}
      <section className="bg-secondary/50 py-16">
        <div className="mx-auto max-w-6xl px-4">
          <p className="text-center text-xs uppercase tracking-[0.3em] text-gold">
            What Shirdi orders
          </p>
          <h2 className="mt-2 text-center font-display text-3xl text-primary sm:text-4xl">
            Signature Dishes
          </h2>
          <div className="gold-rule mx-auto my-4" />
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {signatures.map((dish) => (
              <Link
                key={dish.id}
                to="/menu"
                className="surface-card group overflow-hidden rounded-2xl"
              >
                <img
                  src={repairedImageFor(dish)}
                  alt={dish.name}
                  loading="lazy"
                  width={720}
                  height={540}
                  className="h-48 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="flex items-center justify-between gap-3 p-4">
                  <h3 className="font-display text-lg text-primary">{dish.name}</h3>
                  <span className="font-display text-lg text-gold">
                    {formatPrice(dish.price)}
                  </span>
                </div>
              </Link>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Button asChild size="lg">
              <Link to="/menu">
                <UtensilsCrossed className="size-4" /> All 260+ dishes
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* HIGHLIGHTS */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-center font-display text-3xl text-primary sm:text-4xl">
          Why pilgrims keep coming back
        </h2>
        <div className="gold-rule mx-auto my-4" />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((h) => (
            <div key={h.title} className="surface-card rounded-xl p-6">
              <h3 className="font-display text-lg text-primary">{h.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{h.text}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
