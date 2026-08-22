import { createFileRoute } from "@tanstack/react-router";
import reception from "@/assets/reception.jpg";
import { hotel } from "@/data/hotel";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Swami Madras Hotel, Shirdi" },
      {
        name: "description",
        content:
          "About Swami Madras Hotel in Shirdi: our South Indian kitchen, our hospitality and how we look after pilgrims and travellers.",
      },
      { property: "og:title", content: "About Swami Madras Hotel" },
      {
        property: "og:description",
        content:
          "Our South Indian kitchen and hospitality for pilgrims and travellers in Shirdi.",
      },
    ],
  }),
  component: About,
});

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-10">
      <h2 className="text-2xl text-primary">{title}</h2>
      <div className="gold-rule my-3" />
      <div className="space-y-3 text-muted-foreground">{children}</div>
    </section>
  );
}

function About() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-4xl text-primary">About {hotel.name}</h1>
      <div className="gold-rule my-4" />
      <img
        src={reception}
        alt="Hotel reception (placeholder image)"
        loading="lazy"
        width={1200}
        height={800}
        className="mt-6 w-full rounded-2xl object-cover"
      />

      <Section title="Our Hotel">
        <p>
          [Editable placeholder] Add the hotel's own story here — when it
          started, who runs it, and what guests can expect. We have not added
          any historical claims; please replace this text with your own
          details.
        </p>
      </Section>

      <Section title="South Indian Food Heritage">
        <p>
          [Editable placeholder] Describe the kitchen here — the South Indian
          dishes you are known for, how the batter and chutneys are prepared,
          and anything special about your cooking style.
        </p>
      </Section>

      <Section title="Hospitality">
        <p>
          [Editable placeholder] Describe your hospitality — reception hours,
          help with travel and darshan, family-friendly service, cleanliness
          standards, and any assistance offered to pilgrims.
        </p>
      </Section>

      <p className="mt-10 text-xs text-muted-foreground">
        Note: images on this website are placeholder photographs and are not
        pictures of the hotel. They can be replaced with the hotel's own
        photographs.
      </p>
    </div>
  );
}
