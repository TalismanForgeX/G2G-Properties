import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Mail, Phone } from "lucide-react";
import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import ScrollScene from "@/components/site/ScrollScene";
import PropertyCard from "@/components/site/PropertyCard";
import { Button } from "@/components/ui/button";
import { properties } from "@/data/properties";
import { services } from "@/data/services";

import bgLondon from "@/assets/bg-london.jpg";
import bgCanary from "@/assets/bg-canary.jpg";
import bgInterior from "@/assets/bg-interior.jpg";
import bgCyprus from "@/assets/bg-cyprus.jpg";
import bgBodrum from "@/assets/bg-bodrum.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "G2G Properties — London Estate Agents | Going That Extra Mile" },
      {
        name: "description",
        content:
          "Independent London estate agency. Sales, lettings, short term stays, management, Cyprus investment and chauffeurs. Call 020 3576 1086.",
      },
      { property: "og:title", content: "G2G Properties — Going That Extra Mile" },
      { property: "og:image", content: bgLondon },
    ],
  }),
  component: Home,
});

function Home() {
  const featured = properties.slice(0, 6);

  return (
    <div className="bg-background text-foreground">
      <Header />

      {/* HERO */}
      <section className="relative min-h-[100svh] w-full overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${bgLondon})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/30 to-background" />

        <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-[1600px] flex-col justify-between px-5 pb-10 pt-32 md:px-12 md:pb-16 md:pt-40">
          <div className="reveal max-w-5xl">
            <div className="eyebrow text-gold mb-6">Est. London · UKALA Regulated</div>
            <h1 className="display-xl">
              Property,
              <br />
              <span className="serif-italic text-gold">re-imagined</span> for
              <br />
              the way you live.
            </h1>
          </div>

          <div className="reveal flex flex-col gap-8 md:flex-row md:items-end md:justify-between" style={{ animationDelay: "300ms" }}>
            <p className="max-w-md text-base md:text-lg text-foreground/85 leading-relaxed">
              G2G Properties is an independent London agency for sales, lettings, short term stays and
              international investment. We move quickly. We negotiate hard. We go that extra mile.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <Button asChild size="lg" className="rounded-full bg-gold text-ink hover:bg-gold-soft font-medium px-6 h-12">
                <a href="mailto:hello@g2gproperties.co.uk?subject=Enquiry%20%E2%80%94%20G2G%20Properties&body=Hi%20G2G%20team%2C%0A%0AI'd%20like%20to%20get%20in%20touch%20about%3A%0A%0A">
                  <Mail className="mr-2 size-4" /> Email Us
                </a>
              </Button>
              <Link
                to="/properties"
                className="inline-flex h-12 items-center gap-2 rounded-full border border-border bg-background/30 backdrop-blur px-6 text-sm hover:border-gold/60 transition-colors"
              >
                Browse properties <ArrowUpRight className="size-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* MARQUEE — regulators */}
      <section className="border-y border-border/60 py-6 overflow-hidden bg-background">
        <div className="flex marquee whitespace-nowrap text-muted-foreground/70">
          {Array.from({ length: 4 }).flatMap((_, k) =>
            ["UKALA", "Property Redress Scheme", "AML Supervised", "Rightmove Listed", "Company No. 12573227"].map(
              (w, i) => (
                <span key={`${k}-${i}`} className="eyebrow mx-10 flex items-center gap-10">
                  {w}
                  <span className="size-1 rounded-full bg-gold" />
                </span>
              ),
            ),
          )}
        </div>
      </section>

      {/* SCROLL SCENE — Canary */}
      <ScrollScene
        image={bgCanary}
        eyebrow="01 — Sales & Lettings"
        title={
          <>
            From dock-side <span className="serif-italic text-gold">towers</span>
            <br /> to garden flats.
          </>
        }
      >
        Whether you're letting your first studio or selling a family home in Bishop's Stortford, G2G handles
        every step with the same obsessive care. Honest valuations, professional photography, premium portal
        exposure.
      </ScrollScene>

      {/* FEATURED PROPERTIES */}
      <section className="relative py-24 md:py-32">
        <div className="mx-auto max-w-[1600px] px-5 md:px-12">
          <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <div className="eyebrow text-gold mb-4">Currently on the market</div>
              <h2 className="display-lg max-w-xl">
                Ten <span className="serif-italic text-gold">handpicked</span> homes.
              </h2>
            </div>
            <Link
              to="/properties"
              className="hover-link inline-flex items-center gap-2 text-sm text-foreground/80 self-start md:self-end"
            >
              View all 10 listings <ArrowUpRight className="size-4" />
            </Link>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((p, i) => (
              <PropertyCard key={p.id} p={p} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* SCROLL SCENE — interior */}
      <ScrollScene
        image={bgInterior}
        eyebrow="02 — Short Term & Airbnb"
        title={
          <>
            Hotel-grade hosting.
            <br />
            <span className="serif-italic text-gold">Yours, hands-off.</span>
          </>
        }
        align="right"
      >
        Dynamic pricing, professional turn-arounds, 24-hour guest support and listings on every channel that
        matters. From a £165 night in Royal Wharf to a £250 Canary Wharf penthouse.
      </ScrollScene>

      {/* SERVICES */}
      <section className="relative py-24 md:py-32 bg-background">
        <div className="mx-auto max-w-[1600px] px-5 md:px-12">
          <div className="mb-16 max-w-3xl">
            <div className="eyebrow text-gold mb-4">What we do</div>
            <h2 className="display-lg">
              Six services. <span className="serif-italic text-gold">One</span> team.
            </h2>
          </div>

          <div className="divide-y divide-border/60 border-y border-border/60">
            {services.map((s) => (
              <Link
                key={s.id}
                to="/services"
                hash={s.id}
                className="group grid grid-cols-12 gap-4 py-6 md:py-8 transition-colors hover:bg-card/30 px-2 -mx-2 rounded-lg"
              >
                <div className="col-span-2 md:col-span-1 eyebrow text-gold pt-1">{s.number}</div>
                <div className="col-span-10 md:col-span-4">
                  <h3 className="font-display text-2xl md:text-4xl group-hover:translate-x-1 transition-transform">
                    {s.title}
                  </h3>
                  {s.tag && (
                    <span className="mt-2 inline-block rounded-full border border-gold/60 px-2.5 py-0.5 text-[10px] text-gold uppercase tracking-widest">
                      {s.tag}
                    </span>
                  )}
                </div>
                <div className="col-span-12 md:col-span-6 text-sm md:text-base text-muted-foreground leading-relaxed">
                  {s.blurb}
                </div>
                <div className="col-span-12 md:col-span-1 flex md:justify-end items-start pt-2">
                  <ArrowUpRight className="size-5 text-foreground/40 group-hover:text-gold transition-colors" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SCROLL SCENE — Cyprus */}
      <ScrollScene
        image={bgCyprus}
        eyebrow="03 — Cyprus Investment"
        title={
          <>
            Direct access to
            <br />
            <span className="serif-italic text-gold">The Minthis Residence.</span>
          </>
        }
      >
        A 600-year-old monastery estate reborn as a championship golf and wellness resort. We coordinate
        viewings, legal, tax and the Cyprus residency pathway end-to-end. From £320,000.
      </ScrollScene>

      {/* SCROLL SCENE — Bodrum */}
      <ScrollScene
        image={bgBodrum}
        eyebrow="04 — Bodrum, Turkey"
        title={
          <>
            Sea-view residences
            <br />
            <span className="serif-italic text-gold">from €95,000.</span>
          </>
        }
        align="right"
      >
        Turn-key two-bedroom apartments above Bodrum harbour with shared pool, established rental yield and
        full title deeds for international owners.
      </ScrollScene>

      {/* CTA */}
      <section className="relative py-24 md:py-40 bg-background">
        <div className="mx-auto max-w-[1600px] px-5 md:px-12 text-center">
          <div className="eyebrow text-gold mb-6">Talk to us</div>
          <h2 className="display-xl mx-auto max-w-5xl">
            Going <span className="serif-italic text-gold">that</span> extra mile.
          </h2>
          <p className="mx-auto mt-8 max-w-xl text-muted-foreground">
            One email. Honest advice. No pressure. Drop us a line at{" "}
            <a href="mailto:hello@g2gproperties.co.uk" className="text-gold hover-link">hello@g2gproperties.co.uk</a>{" "}
            and the G2G team will come back to you.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <Button asChild size="lg" className="rounded-full bg-gold text-ink hover:bg-gold-soft h-12 px-6">
              <a href="mailto:hello@g2gproperties.co.uk?subject=Enquiry%20%E2%80%94%20G2G%20Properties">
                <Mail className="mr-2 size-4" /> Email Us
              </a>
            </Button>
            <a
              href="tel:+442035761086"
              className="inline-flex h-12 items-center gap-2 rounded-full border border-border px-6 text-sm hover:border-gold/60"
            >
              <Phone className="size-4" /> 020 3576 1086
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
