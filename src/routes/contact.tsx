import { createFileRoute } from "@tanstack/react-router";
import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import { Button } from "@/components/ui/button";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import CopyEmailButton from "@/components/site/CopyEmailButton";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — G2G Properties" },
      {
        name: "description",
        content: "Email hello@g2gproperties.co.uk, call 020 3576 1086, or WhatsApp the G2G team.",
      },
      { property: "og:title", content: "Contact G2G Properties" },
      { property: "og:description", content: "Talk to the G2G team — email, call or WhatsApp." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <div className="bg-background text-foreground min-h-screen">
      <Header />
      <main className="mx-auto max-w-[1200px] px-5 md:px-12 pt-32 md:pt-40 pb-24">
        <div className="reveal">
          <div className="eyebrow text-gold mb-4">Get in touch</div>
          <h1 className="display-xl">
            Let's <span className="serif-italic text-gold">talk</span>.
          </h1>
        </div>

        <div className="grid gap-10 md:grid-cols-2 mt-16">
          <div className="space-y-6">
            <ContactRow
              icon={<Phone className="size-5" />}
              label="Call us directly"
              value="020 3576 1086"
              href="tel:+442035761086"
            />
            <ContactRow
              icon={<MessageCircle className="size-5" />}
              label="WhatsApp"
              value="Message the team"
              href="https://wa.me/442035761086"
            />
            <ContactRow
              icon={<Mail className="size-5" />}
              label="Email"
              value="hello@g2gproperties.co.uk"
              href="mailto:hello@g2gproperties.co.uk"
            />
            <ContactRow
              icon={<MapPin className="size-5" />}
              label="Office"
              value="London, United Kingdom"
            />
          </div>

          <div className="rounded-2xl border border-border bg-card p-8 md:p-10 flex flex-col justify-between min-h-[320px]">
            <div>
              <h2 className="display-lg !text-3xl mb-3">Email the team.</h2>
              <p className="text-muted-foreground text-sm">
                Tell us what you're working on at{" "}
                <a href="mailto:hello@g2gproperties.co.uk" className="text-gold hover-link">hello@g2gproperties.co.uk</a>
                {" "}— include your name, phone and a short note. We'll come straight back to you.
              </p>
            </div>
            <div className="flex flex-col gap-3 mt-8">
              <Button asChild size="lg" className="w-full rounded-full bg-gold text-ink hover:bg-gold-soft">
                <a href="mailto:hello@g2gproperties.co.uk?subject=Enquiry%20%E2%80%94%20G2G%20Properties&body=Hi%20G2G%20team%2C%0A%0AName%3A%0APhone%3A%0AEnquiry%3A%0A%0A">
                  <Mail className="size-4 mr-2" /> Email Us
                </a>
              </Button>
              <CopyEmailButton className="self-center" label="Copy hello@g2gproperties.co.uk" />
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

function ContactRow({
  icon,
  label,
  value,
  href,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href?: string;
}) {
  const inner = (
    <div className="group flex items-center gap-5 rounded-xl border border-border bg-card p-5 transition-colors hover:border-gold/60">
      <div className="flex size-12 items-center justify-center rounded-full bg-gold/10 text-gold">{icon}</div>
      <div>
        <div className="eyebrow text-muted-foreground">{label}</div>
        <div className="font-display text-xl mt-1 group-hover:text-gold transition-colors">{value}</div>
      </div>
    </div>
  );
  return href ? (
    <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">
      {inner}
    </a>
  ) : (
    inner
  );
}
