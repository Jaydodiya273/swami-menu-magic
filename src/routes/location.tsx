import { createFileRoute } from "@tanstack/react-router";
import { Navigation, MapPin } from "lucide-react";
import { hotel, mapEmbedUrl, mapDirectionsUrl } from "@/data/hotel";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/Reveal";

export const Route = createFileRoute("/location")({
  head: () => ({ meta: [
    { title: "Location — Hotel Swami Madras, Shirdi" },
    { name: "description", content: "Find Hotel Swami Madras on Pimpalwadi Road in Shirdi, Maharashtra. View the map and get directions." },
    { property: "og:title", content: "Location — Hotel Swami Madras, Shirdi" },
    { property: "og:description", content: "Map and directions to Hotel Swami Madras in Shirdi." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ]}), component: LocationPage,
});

function LocationPage() {
  return <div>
    <section className="bg-primary px-5 py-16 text-center text-primary-foreground sm:py-20"><p className="editorial-kicker">Pimpalwadi Road · Shirdi</p><h1 className="mt-4 font-display text-5xl sm:text-7xl">Find your way<br /><em className="text-gold">to our table.</em></h1></section>
    <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-24">
      <div className="grid gap-10 lg:grid-cols-[.65fr_1.35fr]">
        <Reveal className="flex flex-col justify-center"><MapPin className="size-6 text-gold" /><h2 className="mt-5 font-display text-3xl text-primary">In the heart of Shirdi</h2><address className="mt-5 not-italic leading-7 text-muted-foreground">{hotel.addressLines.map((line) => <span key={line} className="block">{line}</span>)}</address><Button asChild size="lg" className="mt-7 self-start"><a href={mapDirectionsUrl} target="_blank" rel="noreferrer"><Navigation /> Get directions</a></Button></Reveal>
        <Reveal delay={100} className="overflow-hidden border border-border"><iframe title="Map showing Hotel Swami Madras" src={mapEmbedUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-[440px] w-full sm:h-[560px]" /></Reveal>
      </div>
    </section>
  </div>;
}