import { createFileRoute } from "@tanstack/react-router";
import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import { Button } from "@/components/ui/button";
import { services } from "@/data/services";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — G2G Properties" },
      {
        name: "description",
        content:
          "Six services from G2G: Sales, Lettings, Short Term, Property Management, Cyprus Investment and GoodtoGo Chauffeurs.",
      },
      { property: "og:title", content: "G2G Services — Sales, Lettings, Short Term, Cyprus, Chauffeurs" },
      {
        property: "og:description",
        content: "One team. Six services. Use G2G20 for 20% off your first chauffeur booking.",
      },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <div className="bg-background text-foreground min-h-screen">
      <Header />
      <main className="mx-auto max-w-[1600px] px-5 md:px-12 pt-32 md:pt-40 pb-24">
        <div className="reveal mb-16 max-w-3xl">
          <div className="eyebrow text-gold mb-4">What we do</div>
          <h1 className="display-lg">
            Six services. <span className="serif-italic text-gold">One</span> team.
          </h1>
          <p className="mt-6 text-muted-foreground">
            From a single Airbnb turn-around to a full Cyprus residency pathway — G2G covers every angle of
            modern property.
          </p>
        </div>

        <div className="space-y-12 md:space-y-20">
          {services.map((s, i) => (
            <article
              id={s.id}
              key={s.id}
              className={`grid gap-8 md:grid-cols-12 scroll-mt-32 ${i % 2 ? "md:[&>*:first-child]:order-2" : ""}`}
            >
              <div className="md:col-span-5">
                <div className="font-display text-7xl md:text-9xl text-gold/30 leading-none">{s.number}</div>
                <h2 className="display-lg !text-4xl md:!text-5xl mt-4">{s.title}</h2>
                {s.tag && (
                  <span className="mt-3 inline-block rounded-full border border-gold/60 bg-gold/10 px-3 py-1 text-xs text-gold uppercase tracking-widest">
                    {s.tag}
                  </span>
                )}
              </div>
              <div className="md:col-span-7 space-y-5">
                <p className="text-lg text-foreground/90 leading-relaxed">{s.blurb}</p>
                <p className="text-muted-foreground leading-relaxed">{s.details}</p>
                <Button asChild variant="ghost" className="rounded-full text-gold hover:bg-gold/10 px-0 hover:px-4">
                  <a href={`mailto:hello@g2gproperties.co.uk?subject=${encodeURIComponent(`Enquiry — ${s.title}`)}&body=${encodeURIComponent(`Hi G2G team,\n\nI'd like to enquire about ${s.title}.\n\nPlease email me back with more details.\n\nThanks,\n`)}`}>
                    Email us about {s.title} →
                  </a>
                </Button>
              </div>
            </article>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
