import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, MapPin } from "lucide-react";
import heroImg from "@/assets/hero.jpg";
import thali from "@/assets/food-thali.jpg";
import dosa from "@/assets/food-dosa.jpg";
import coffee from "@/assets/food-coffee.jpg";
import reception from "@/assets/reception.jpg";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/Reveal";
import { hotel, hotelIntro, highlights, heritageStats } from "@/data/hotel";
import { menuItems, signatureDishIds, imageFor, formatPrice } from "@/data/menu";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Hotel Swami Madras, Shirdi — Since 1940" },
      { name: "description", content: "Shirdi's oldest Madras kitchen, serving pure vegetarian South Indian food on Pimpalwadi Road since 1940. Browse 260+ dishes." },
      { property: "og:title", content: "Hotel Swami Madras, Shirdi — Since 1940" },
      { property: "og:description", content: "Pure vegetarian South Indian food in Shirdi, served with devotion since 1940." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

function Home() {
  const signatures = signatureDishIds.map((id) => menuItems.find((item) => item.id === id)).filter((item): item is NonNullable<typeof item> => Boolean(item)).slice(0, 3);

  return (
    <div>
      <section className="relative min-h-[82svh] overflow-hidden bg-primary">
        <img src={heroImg} alt="Hotel Swami Madras dining hall in Shirdi" width={1920} height={1280} className="ken-burns absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/60 to-primary/10" />
        <div className="relative mx-auto flex min-h-[82svh] max-w-7xl items-center px-5 py-20 lg:px-8">
          <div className="fade-up max-w-3xl text-primary-foreground">
            <p className="editorial-kicker text-gold">Pimpalwadi Road · Shirdi · Since 1940</p>
            <h1 className="mt-5 font-display text-5xl leading-[1.02] sm:text-7xl lg:text-[6.5rem]">
              Shirdi came for <em className="font-normal text-gold">darshan.</em><br />It stayed for the dosa.
            </h1>
            <p className="mt-7 max-w-lg text-sm leading-7 text-primary-foreground/85 sm:text-base">
              Eighty-five years of stone-ground batter, filter coffee, and pure vegetarian hospitality in the heart of Shirdi.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button asChild size="lg"><Link to="/menu">Explore 260+ dishes <ArrowRight /></Link></Button>
              <Button asChild size="lg" variant="outline" className="border-primary-foreground/50 bg-transparent text-primary-foreground hover:bg-primary-foreground hover:text-primary"><Link to="/about">Our story</Link></Button>
            </div>
          </div>
        </div>
        <p className="absolute bottom-6 right-8 hidden origin-bottom-right rotate-90 text-[9px] uppercase tracking-[0.3em] text-primary-foreground/60 lg:block">A Shirdi tradition</p>
      </section>

      <section className="border-y border-border bg-background py-7">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-border px-5 md:grid-cols-4 lg:px-8">
          {heritageStats.map((stat) => (
            <div key={stat.label} className="px-3 py-3 text-center">
              <p className="font-display text-3xl text-primary sm:text-4xl">{stat.value}</p>
              <p className="mt-1 text-[9px] uppercase tracking-[0.18em] text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-24 lg:grid-cols-[1.05fr_.95fr] lg:px-8 lg:py-32">
        <Reveal className="relative mx-auto w-full max-w-xl pb-12 pr-8 sm:pb-20 sm:pr-20">
          <div className="overflow-hidden"><img src={reception} alt="Hotel Swami Madras on Pimpalwadi Road" loading="lazy" className="image-breathe aspect-[4/5] w-full object-cover" /></div>
          <img src={coffee} alt="Traditional South Indian filter coffee" loading="lazy" className="absolute bottom-0 right-0 aspect-[4/5] w-32 border-8 border-background object-cover sm:w-52" />
        </Reveal>
        <Reveal delay={100}>
          <p className="editorial-kicker">A living landmark</p>
          <h2 className="mt-4 max-w-xl font-display text-4xl leading-tight text-primary sm:text-6xl">Three generations.<br /><em>One beloved table.</em></h2>
          <div className="gold-rule my-7" />
          <p className="max-w-xl leading-8 text-muted-foreground">{hotelIntro}</p>
          <Link to="/about" className="editorial-link mt-8 text-primary">Discover our story <ArrowRight className="size-4" /></Link>
        </Reveal>
      </section>

      <section className="bg-primary py-24 text-primary-foreground lg:py-32">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <Reveal className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div><p className="editorial-kicker">From our kitchen</p><h2 className="mt-4 font-display text-4xl sm:text-6xl">The dishes people<br /><em>remember.</em></h2></div>
            <Link to="/menu" className="editorial-link text-gold">View the full menu <ArrowRight className="size-4" /></Link>
          </Reveal>
          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {signatures.map((dish, index) => (
              <Reveal key={dish.id} delay={index * 100}>
                <Link to="/menu" className="group block">
                  <div className="overflow-hidden"><img src={imageFor(dish)} alt={dish.name} loading="lazy" className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-105" /></div>
                  <div className="flex justify-between gap-4 border-b border-primary-foreground/20 py-5">
                    <h3 className="font-display text-xl">{dish.name}</h3><span className="text-gold">{formatPrice(dish.price)}</span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8 lg:py-32">
        <Reveal className="text-center"><p className="editorial-kicker">Why we endure</p><h2 className="mt-4 font-display text-4xl text-primary sm:text-6xl">Made slowly. Served warmly.</h2></Reveal>
        <div className="mt-14 grid border-y border-border md:grid-cols-4">
          {highlights.map((item, index) => (
            <Reveal key={item.title} delay={index * 80} className="border-b border-border px-6 py-9 last:border-0 md:border-b-0 md:border-r md:last:border-r-0">
              <span className="font-display text-3xl text-gold">0{index + 1}</span>
              <h3 className="mt-5 font-display text-xl text-primary">{item.title}</h3><p className="mt-3 text-sm leading-6 text-muted-foreground">{item.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="grid min-h-[580px] lg:grid-cols-2">
        <div className="overflow-hidden"><img src={dosa} alt="Crisp dosa served at Hotel Swami Madras" loading="lazy" className="image-breathe h-full min-h-[380px] w-full object-cover" /></div>
        <div className="flex items-center bg-secondary px-6 py-16 sm:px-14 lg:px-20">
          <Reveal><p className="editorial-kicker">Come hungry</p><h2 className="mt-4 font-display text-4xl leading-tight text-primary sm:text-6xl">Your table in<br />the heart of Shirdi.</h2><p className="mt-6 max-w-md leading-7 text-muted-foreground">Find us on Pimpalwadi Road and make a delicious ritual part of your Shirdi visit.</p><Button asChild size="lg" className="mt-8"><Link to="/location"><MapPin /> Find us</Link></Button></Reveal>
        </div>
      </section>
    </div>
  );
}