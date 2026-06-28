import { Link } from "@tanstack/react-router";
import { ArrowUpRight, BedDouble, Bath } from "lucide-react";
import { type Property, toneGradient, typeLabel } from "@/data/properties";

export default function PropertyCard({ p, index = 0 }: { p: Property; index?: number }) {
  const cover = p.images?.[0];
  return (
    <Link
      to="/properties/$id"
      params={{ id: p.id }}
      className="group block reveal"
      style={{ animationDelay: `${index * 60}ms` }}
    >
      <div
        className={`relative aspect-[4/5] overflow-hidden rounded-2xl bg-gradient-to-br ${toneGradient(
          p.tone,
        )} transition-transform duration-700 group-hover:scale-[1.01]`}
      >
        {cover ? (
          <img
            src={cover}
            alt={`${p.title} — ${p.location}`}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-105"
          />
        ) : null}
        {/* Readability scrim */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/40" />

        <div className="absolute inset-0 flex flex-col justify-between p-5 md:p-6">
          <div className="flex items-start justify-between">
            <span className="rounded-full bg-background/60 backdrop-blur-sm border border-border/40 px-3 py-1 text-[10px] uppercase tracking-widest text-foreground/90">
              {typeLabel(p.type)}
            </span>
            <div className="size-10 rounded-full bg-gold text-ink flex items-center justify-center opacity-0 -translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
              <ArrowUpRight className="size-5" />
            </div>
          </div>

          <div>
            <div className="serif-italic text-xs text-foreground/80 mb-1">{p.location}</div>
            <h3 className="font-display text-2xl md:text-3xl leading-tight text-white">
              {p.title}
            </h3>
            <div className="mt-4 flex items-end justify-between">
              <div>
                <div className="font-display text-xl text-gold">{p.price}</div>
                {p.priceNote && <div className="text-[10px] text-foreground/70 uppercase tracking-wider">{p.priceNote}</div>}
              </div>
              <div className="flex items-center gap-3 text-xs text-foreground/80">
                <span className="flex items-center gap-1"><BedDouble className="size-3.5" />{p.beds}</span>
                <span className="flex items-center gap-1"><Bath className="size-3.5" />{p.baths}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
