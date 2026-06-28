import { Link } from "@tanstack/react-router";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import CopyEmailButton from "./CopyEmailButton";
export default function Footer() {
  return (
    <footer className="relative border-t border-border/60 bg-background">
      <div className="mx-auto max-w-[1600px] px-5 md:px-10 py-16 md:py-24">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="display-lg">
              Going <span className="serif-italic text-gold">That</span> Extra Mile.
            </h2>
            <p className="mt-6 max-w-md text-sm text-muted-foreground leading-relaxed">
              G2G Properties is an independent London estate agency specialising in sales, lettings, short term
              stays and international investment. Talk to us — we move quickly and we mean it.
            </p>
          </div>
          <div className="lg:col-span-3 space-y-3 text-sm">
            <div className="eyebrow text-muted-foreground mb-4">Contact</div>
            <a href="tel:+442035761086" className="flex items-center gap-3 hover:text-gold transition-colors">
              <Phone className="size-4 text-gold" /> 020 3576 1086
            </a>
            <a href="https://wa.me/442035761086" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-gold transition-colors">
              <MessageCircle className="size-4 text-gold" /> WhatsApp us
            </a>
            <a href="mailto:hello@g2gproperties.co.uk" className="flex items-center gap-3 hover:text-gold transition-colors">
              <Mail className="size-4 text-gold" /> hello@g2gproperties.co.uk
            </a>
            <CopyEmailButton className="ml-7" />
            <div className="flex items-start gap-3 text-muted-foreground pt-1">
              <MapPin className="size-4 text-gold mt-0.5" />
              <span>
                G2G Properties Ltd
                <br />
                London, United Kingdom
              </span>
            </div>
          </div>
          <div className="lg:col-span-2 space-y-3 text-sm">
            <div className="eyebrow text-muted-foreground mb-4">Explore</div>
            <Link to="/properties" className="block hover-link">Properties</Link>
            <Link to="/services" className="block hover-link">Services</Link>
            <Link to="/about" className="block hover-link">About</Link>
            <Link to="/contact" className="block hover-link">Contact</Link>
          </div>
          <div className="lg:col-span-2 space-y-3 text-sm">
            <div className="eyebrow text-muted-foreground mb-4">Regulated by</div>
            {["UKALA", "Property Redress Scheme", "AML Supervised", "Rightmove Listed"].map((b) => (
              <div key={b} className="inline-flex mr-2 mb-2 rounded-full border border-border/80 px-3 py-1 text-[11px] text-foreground/80">
                {b}
              </div>
            ))}
          </div>
        </div>
        <div className="mt-16 flex flex-col gap-2 border-t border-border/60 pt-8 text-xs text-muted-foreground md:flex-row md:items-center md:justify-between">
          <div>© {new Date().getFullYear()} G2G Properties Ltd. Company No. 12573227.</div>
          <div className="flex items-center gap-4">
            <span className="serif-italic">Going That Extra Mile.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
