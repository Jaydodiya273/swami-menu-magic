import { createFileRoute } from "@tanstack/react-router";
import storefront from "@/assets/swami-madras-storefront.png.asset.json";
import { hotel, heritageStats } from "@/data/hotel";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "Our Story Since 1940 — Hotel Swami Madras, Shirdi" },
      {
        name: "description",
        content:
          "The story of Hotel Swami Madras: Shirdi's oldest Madras kitchen since 1940, its pure vegetarian food heritage and the Annadhan seva of Shri Sai Bhagavathi Pratishthan.",
      },
      { property: "og:title", content: "Our Story Since 1940 — Hotel Swami Madras" },
      {
        property: "og:description",
        content:
          "Eighty-five years of pure vegetarian South Indian cooking on Pimpalwadi Road, Shirdi.",
      },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: About,
});

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-10">
      <h2 className="font-display text-2xl text-primary">{title}</h2>
      <div className="gold-rule my-3" />
      <div className="space-y-3 text-muted-foreground">{children}</div>
    </section>
  );
}

function About() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <span className="est-seal">Est. {hotel.established}</span>
      <h1 className="mt-5 font-display text-4xl text-primary">
        The oldest Madras kitchen in Shirdi
      </h1>
      <div className="gold-rule my-4" />
      <img
        src={reception}
        alt="Hotel Swami Madras on Pimpalwadi Road, Shirdi"
        loading="lazy"
        width={1200}
        height={800}
        className="mt-6 w-full rounded-2xl object-cover"
      />

      <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {heritageStats.map((s) => (
          <div key={s.label} className="surface-card rounded-xl p-4 text-center">
            <p className="font-display text-2xl text-gold">{s.value}</p>
            <p className="mt-1 text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
              {s.label}
            </p>
          </div>
        ))}
      </div>

      <Section title="Since 1940">
        <p>
          Hotel Swami Madras opened its doors on Pimpalwadi Road in 1940, when
          Shirdi was still a small village of dust roads and bullock carts and
          the queue for darshan was short enough to see the end of. Travellers
          who had walked from the railway station needed one thing before the
          temple: a hot meal they could trust. That is what this kitchen was
          built to give them, and it has been giving it every single day since.
        </p>
        <p>
          Three generations later the address has not changed, the vessels are
          the same copper-bottomed ones, and the family still tastes the sambar
          before the first plate leaves the kitchen. [Editable placeholder — add
          the family names and dates you would like recorded here.]
        </p>
      </Section>

      <Section title="Our South Indian food heritage">
        <p>
          Everything begins the night before. Rice and urad dal are soaked and
          stone-ground into a batter that rests overnight, which is why the
          dosas crisp the way they do and the idlis come out light. Chutneys are
          pounded fresh each morning, sambar is built on a masala roasted in
          house, and the filter coffee decoction drips slowly the old Madras way
          — never rushed, never reheated.
        </p>
        <p>
          Over eighty-five years the menu has grown from a handful of tiffin
          items to more than 260 dishes: forty-plus dosas, Punjabi and paneer
          gravies, tandoor breads from a coal bhatti, Chinese, and full thalis
          at lunch and dinner. The kitchen has always been, and will always be,
          one hundred percent pure vegetarian.
        </p>
      </Section>

      <Section title="Annadhan seva">
        <p>
          Hotel Swami Madras is part of {hotel.trust}, a trust with a long
          legacy of annadhan. On an average day we help serve food to around
          2,500 people. In Kali Yuga, annadan is prescribed as a sadhana — a
          means of accomplishment in life — and we are grateful to every guest
          whose meal here supports it. You can read more, see pictures and
          donate at{" "}
          <a
            className="text-primary underline decoration-gold underline-offset-4"
            href={hotel.trustUrl}
            target="_blank"
            rel="noreferrer"
          >
            saibhagvati.org
          </a>
          .
        </p>
      </Section>

      <Section title="Hospitality">
        <p>
          Family tables, quick service for pilgrims heading to darshan, and
          staff who will happily tell you what to order if it is your first
          time. [Editable placeholder — add seating capacity, group and function
          catering, and any assistance you offer visiting devotees.]
        </p>
      </Section>

      <p className="mt-10 text-xs text-muted-foreground">
        Note: the photographs on this website are placeholders and can be
        replaced with the hotel's own pictures.
      </p>
    </div>
  );
}
