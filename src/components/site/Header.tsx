import { Link } from "@tanstack/react-router";
import { Mail, Phone } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";


export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-background/70 backdrop-blur-xl border-b border-border/60" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1600px] items-center justify-between px-5 md:h-20 md:px-10">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="size-9 rounded-full bg-gold text-ink flex items-center justify-center font-display font-bold text-lg transition-transform group-hover:rotate-[20deg]">
            G
          </div>
          <div className="hidden sm:block">
            <div className="font-display text-base leading-none">G2G Properties</div>
            <div className="serif-italic text-[10px] text-muted-foreground leading-none mt-1">
              Going That Extra Mile
            </div>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-8 text-sm">
          <Link to="/properties" className="hover-link text-foreground/80 hover:text-foreground">
            Properties
          </Link>
          <Link to="/services" className="hover-link text-foreground/80 hover:text-foreground">
            Services
          </Link>
          <Link to="/about" className="hover-link text-foreground/80 hover:text-foreground">
            About
          </Link>
          <Link to="/contact" className="hover-link text-foreground/80 hover:text-foreground">
            Contact
          </Link>
        </nav>

        <div className="flex items-center gap-2 md:gap-3">
          <a
            href="tel:+442035761086"
            className="inline-flex items-center gap-2 text-xs text-foreground/80 hover:text-gold transition-colors"
            aria-label="Call us"
          >
            <Phone className="size-3.5" />
            <span className="hidden sm:inline">020 3576 1086</span>
          </a>
          <Button
            asChild
            size="sm"
            className="rounded-full bg-gold text-ink hover:bg-gold-soft font-medium px-4 md:px-5"
          >
            <a href="mailto:hello@g2gproperties.co.uk?subject=Enquiry%20%E2%80%94%20G2G%20Properties">
              <Mail className="size-3.5 mr-1.5" /> Email Us
            </a>
          </Button>
        </div>
      </div>
    </header>
  );
}
