import { createFileRoute, Link } from "@tanstack/react-router";
import reception from "@/assets/reception.jpg";
import thali from "@/assets/food-thali.jpg";
import coffee from "@/assets/food-coffee.jpg";
import { Reveal } from "@/components/Reveal";
import { hotel, heritageStats } from "@/data/hotel";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: [
    { title: "Our Story Since 1940 — Hotel Swami Madras" },
    { name: "description", content: "Discover Hotel Swami Madras, Shirdi's oldest Madras kitchen, its pure vegetarian heritage and Annadhan seva." },
    { property: "og:title", content: "Our Story Since 1940 — Hotel Swami Madras" },
    { property: "og:description", content: "Eighty-five years of pure vegetarian South Indian cooking in Shirdi." },
    { property: "og:type", content: "article" }, { name: "twitter:card", content: "summary_large_image" },
  ]}), component: About,
});

function About() {
  return <div>
    <section className="relative min-h-[68svh] overflow-hidden bg-primary">
      <img src={reception} alt="Hotel Swami Madras in Shirdi" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-primary/70" />
      <div className="relative mx-auto flex min-h-[68svh] max-w-7xl items-end px-5 py-16 lg:px-8"><div className="max-w-4xl text-primary-foreground"><p className="editorial-kicker">Our story · Est. {hotel.established}</p><h1 className="mt-4 font-display text-5xl leading-tight sm:text-7xl">The oldest Madras<br /><em className="text-gold">kitchen in Shirdi.</em></h1></div></div>
    </section>
    <section className="border-b border-border"><div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-border px-5 py-6 sm:grid-cols-4 lg:px-8">{heritageStats.map((stat) => <div key={stat.label} className="p-3 text-center"><p className="font-display text-3xl text-primary">{stat.value}</p><p className="mt-1 text-[9px] uppercase tracking-[0.18em] text-muted-foreground">{stat.label}</p></div>)}</div></section>
    <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8 lg:py-32">
      <div className="grid gap-14 lg:grid-cols-[.8fr_1.2fr]"><Reveal><p className="editorial-kicker">Since 1940</p><h2 className="mt-4 font-display text-4xl leading-tight text-primary sm:text-5xl">A meal travellers<br />could trust.</h2></Reveal><Reveal delay={100} className="space-y-5 text-base leading-8 text-muted-foreground"><p>Hotel Swami Madras opened on Pimpalwadi Road in 1940, when Shirdi was still a village of dust roads and bullock carts. Travellers walking from the railway station needed a hot meal before darshan. This kitchen was built to give them one.</p><p>Three generations later, the address remains the same. The family still tastes the sambar before the first plate leaves the kitchen, and every guest is welcomed with the same simple belief: good food is an act of service.</p></Reveal></div>
      <Reveal className="mt-20 grid items-end gap-5 sm:grid-cols-[1.3fr_.7fr]"><img src={thali} alt="Pure vegetarian South Indian thali" loading="lazy" className="aspect-[4/3] h-full w-full object-cover" /><img src={coffee} alt="Traditional filter coffee" loading="lazy" className="aspect-[3/4] h-full w-full object-cover" /></Reveal>
    </section>
    <section className="bg-primary py-24 text-primary-foreground"><div className="mx-auto grid max-w-7xl gap-14 px-5 lg:grid-cols-2 lg:px-8"><Reveal><p className="editorial-kicker">Our food heritage</p><h2 className="mt-4 font-display text-4xl sm:text-5xl">The old Madras way.<br /><em>Never rushed.</em></h2></Reveal><Reveal delay={100} className="space-y-5 leading-8 text-primary-foreground/75"><p>Rice and urad dal are soaked and stone-ground into batter that rests overnight. Chutneys are made fresh each morning, sambar begins with masala roasted in-house, and filter coffee decoction drips slowly.</p><p>The menu has grown to more than 260 dishes—from dosas and tiffin to Punjabi, paneer, tandoor and Chinese favourites—while remaining one hundred percent pure vegetarian.</p></Reveal></div></section>
    <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8"><Reveal className="mx-auto max-w-3xl text-center"><p className="editorial-kicker">Annadhan seva</p><h2 className="mt-4 font-display text-4xl text-primary sm:text-5xl">A meal that serves more.</h2><p className="mt-6 leading-8 text-muted-foreground">Hotel Swami Madras is part of {hotel.trust}, helping serve food to around 2,500 people on an average day. Every meal here supports a longer tradition of nourishment and service.</p><a href={hotel.trustUrl} target="_blank" rel="noreferrer" className="editorial-link mt-8 text-primary">Visit saibhagvati.org</a></Reveal></section>
  </div>;
}