import { createFileRoute } from "@tanstack/react-router";
import { Phone, MessageCircle, Mail, MapPin, Clock, ArrowUpRight } from "lucide-react";
import reception from "@/assets/reception.jpg";
import { hotel, telUrl, whatsappUrl, mapDirectionsUrl } from "@/data/hotel";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/Reveal";

export const Route = createFileRoute("/contact")({
  head: () => ({ meta: [
    { title: "Contact Hotel Swami Madras, Shirdi" },
    { name: "description", content: "Call, WhatsApp, or find Hotel Swami Madras on Pimpalwadi Road in Shirdi." },
    { property: "og:title", content: "Contact Hotel Swami Madras, Shirdi" },
    { property: "og:description", content: "Phone, WhatsApp, address and opening hours for Hotel Swami Madras." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ]}), component: ContactPage,
});

function ContactPage() {
  const whatsapp = whatsappUrl(`Hello ${hotel.name}, I have an enquiry.`);
  return <div>
    <section className="grid min-h-[62svh] bg-primary lg:grid-cols-2">
      <div className="flex items-end px-5 py-16 text-primary-foreground sm:px-12 lg:px-20"><div><p className="editorial-kicker">Come say hello</p><h1 className="mt-4 font-display text-5xl leading-tight sm:text-7xl">We saved you<br /><em className="text-gold">a seat.</em></h1><p className="mt-6 max-w-md leading-7 text-primary-foreground/70">Call ahead, send us a message, or simply walk in on Pimpalwadi Road.</p></div></div>
      <img src={reception} alt="Hotel Swami Madras reception" className="h-full min-h-[340px] w-full object-cover" />
    </section>
    <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-28">
      <div className="grid gap-12 lg:grid-cols-3">
        <Reveal><Phone className="size-5 text-gold" /><h2 className="mt-5 font-display text-2xl text-primary">Reach us</h2><div className="mt-5 space-y-4 text-sm"><a href={telUrl} className="flex items-center justify-between border-b border-border pb-3 hover:text-primary"><span>{hotel.phone}</span><ArrowUpRight className="size-4" /></a><a href={whatsapp} target="_blank" rel="noreferrer" className="flex items-center justify-between border-b border-border pb-3 hover:text-primary"><span>WhatsApp us</span><MessageCircle className="size-4" /></a><a href={`mailto:${hotel.email}`} className="flex items-center justify-between border-b border-border pb-3 hover:text-primary"><span>{hotel.email}</span><Mail className="size-4" /></a></div></Reveal>
        <Reveal delay={100}><MapPin className="size-5 text-gold" /><h2 className="mt-5 font-display text-2xl text-primary">Find us</h2><address className="mt-5 not-italic leading-7 text-muted-foreground">{hotel.addressLines.map((line) => <span key={line} className="block">{line}</span>)}</address><Button asChild variant="outline" className="mt-6"><a href={mapDirectionsUrl} target="_blank" rel="noreferrer">Get directions</a></Button></Reveal>
        <Reveal delay={200}><Clock className="size-5 text-gold" /><h2 className="mt-5 font-display text-2xl text-primary">Opening hours</h2><dl className="mt-5 divide-y divide-border">{hotel.hours.map((row) => <div key={row.label} className="flex justify-between gap-4 py-3 text-sm"><dt>{row.label}</dt><dd className="text-muted-foreground">{row.value}</dd></div>)}</dl></Reveal>
      </div>
    </section>
  </div>;
}