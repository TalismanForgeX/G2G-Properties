import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, BedDouble, Bath, Square, Check, Mail, Phone } from "lucide-react";
import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import { Button } from "@/components/ui/button";
import CopyEmailButton from "@/components/site/CopyEmailButton";
import { properties, toneGradient, typeLabel } from "@/data/properties";
import { useState } from "react";


export const Route = createFileRoute("/properties/$id")({
  loader: ({ params }) => {
    const property = properties.find((p) => p.id === params.id);
    if (!property) throw notFound();
    return { property };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.property.title} — ${loaderData.property.location} | G2G` },
          { name: "description", content: loaderData.property.description },
          { property: "og:title", content: `${loaderData.property.title} — ${loaderData.property.location}` },
          { property: "og:description", content: loaderData.property.description },
        ]
      : [],
  }),
  notFoundComponent: () => (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="text-center">
        <h1 className="display-lg">Property not found</h1>
        <Link to="/properties" className="mt-6 inline-block text-gold hover-link">Back to properties</Link>
      </div>
    </div>
  ),
  component: PropertyDetail,
});

function PropertyDetail() {
  const { property: p } = Route.useLoaderData();
  const [active, setActive] = useState(0);
  const gallery = p.images && p.images.length > 0 ? p.images : [];

  return (
    <div className="bg-background text-foreground min-h-screen">
      <Header />

      <main className="mx-auto max-w-[1600px] px-5 md:px-12 pt-28 md:pt-32 pb-20">
        <Link
          to="/properties"
          className="inline-flex items-center gap-2 text-xs text-muted-foreground hover:text-gold mb-8"
        >
          <ArrowLeft className="size-3.5" /> All properties
        </Link>

        <div className="grid gap-10 lg:grid-cols-12">
          {/* Gallery */}
          <div className="lg:col-span-7">
            <div
              className={`relative aspect-[4/3] overflow-hidden rounded-2xl bg-gradient-to-br ${toneGradient(
                p.tone,
              )}`}
            >
              {gallery[active] ? (
                <img
                  src={gallery[active]}
                  alt={`${p.title} — photo ${active + 1}`}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              ) : null}
              <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/70 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
                <div>
                  <div className="eyebrow text-foreground/80 mb-2">
                    Photo {active + 1} of {gallery.length}
                  </div>
                  <div className="font-display text-2xl md:text-3xl text-white">{p.title}</div>
                </div>
                <span className="rounded-full bg-background/60 backdrop-blur-sm border border-border/40 px-3 py-1 text-[10px] uppercase tracking-widest">
                  {typeLabel(p.type)}
                </span>
              </div>
            </div>

            {gallery.length > 1 && (
              <div className="mt-4 grid grid-cols-4 md:grid-cols-5 gap-3">
                {gallery.map((src: string, i: number) => (
                  <button
                    key={src}
                    onClick={() => setActive(i)}
                    className={`relative aspect-[4/3] overflow-hidden rounded-lg bg-muted transition-all ${
                      active === i ? "ring-2 ring-gold" : "opacity-70 hover:opacity-100"
                    }`}
                  >
                    <img src={src} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>


          {/* Details */}
          <aside className="lg:col-span-5 space-y-8">
            <div>
              <div className="serif-italic text-sm text-gold mb-2">{p.location}</div>
              <h1 className="display-lg !text-4xl md:!text-5xl">{p.title}</h1>
              <div className="mt-6 flex items-baseline gap-2">
                <div className="font-display text-4xl md:text-5xl text-gold">{p.price}</div>
                {p.priceNote && (
                  <div className="text-xs text-muted-foreground uppercase tracking-widest">{p.priceNote}</div>
                )}
              </div>
            </div>

            <div className="flex gap-6 border-y border-border/60 py-5 text-sm">
              <div className="flex items-center gap-2">
                <BedDouble className="size-4 text-gold" /> {p.beds} bed
              </div>
              <div className="flex items-center gap-2">
                <Bath className="size-4 text-gold" /> {p.baths} bath
              </div>
              {p.sqft && (
                <div className="flex items-center gap-2">
                  <Square className="size-4 text-gold" /> {p.sqft}
                </div>
              )}
            </div>

            <p className="text-muted-foreground leading-relaxed">{p.description}</p>

            <div>
              <div className="eyebrow text-gold mb-3">Features</div>
              <ul className="grid grid-cols-1 gap-2 text-sm">
                {p.features.map((f: string) => (
                  <li key={f} className="flex items-center gap-2">
                    <Check className="size-4 text-gold flex-shrink-0" /> {f}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-3 pt-4">
              <Button asChild size="lg" className="w-full rounded-full bg-gold text-ink hover:bg-gold-soft h-12">
                <a href={`mailto:hello@g2gproperties.co.uk?subject=${encodeURIComponent(`Enquiry — ${p.title} (${p.location})`)}&body=${encodeURIComponent(`Hi G2G team,\n\nI'd like to enquire about ${p.title} in ${p.location} (${p.price}).\n\nPlease email me back with availability and next steps.\n\nThanks,\n`)}`}>
                  <Mail className="size-4 mr-2" /> Email Us About This Property
                </a>
              </Button>
              <a
                href="tel:+442035761086"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-border text-sm hover:border-gold/60"
              >
                <Phone className="size-4" /> 020 3576 1086
              </a>
              <CopyEmailButton className="self-center" label="Copy hello@g2gproperties.co.uk" />
            </div>
          </aside>
        </div>
      </main>

      <Footer />
    </div>
  );
}
