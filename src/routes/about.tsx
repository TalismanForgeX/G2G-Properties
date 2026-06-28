import { createFileRoute } from "@tanstack/react-router";
import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — G2G Properties" },
      {
        name: "description",
        content:
          "G2G Properties is an independent London estate agency. UKALA regulated, AML supervised, Company No. 12573227.",
      },
      { property: "og:title", content: "About G2G Properties" },
      { property: "og:description", content: "Independent London estate agency, going that extra mile since day one." },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <div className="bg-background text-foreground min-h-screen">
      <Header />
      <main className="mx-auto max-w-[1200px] px-5 md:px-12 pt-32 md:pt-40 pb-24">
        <div className="reveal">
          <div className="eyebrow text-gold mb-4">About</div>
          <h1 className="display-xl">
            Going <span className="serif-italic text-gold">that</span>
            <br /> extra mile.
          </h1>
        </div>

        <div className="grid gap-12 md:grid-cols-12 mt-20">
          <div className="md:col-span-7 space-y-6 text-lg text-foreground/90 leading-relaxed">
            <p>
              G2G Properties is an independent London estate agency. We're small enough to care about every
              client, and structured enough to handle the most complex transaction.
            </p>
            <p>
              Our team works across sales, lettings, short term hospitality, property management and
              international investment. Whether you're a first-time landlord with one studio in Seven Sisters
              or a private investor exploring Cyprus residency, we treat every brief the same way:{" "}
              <span className="serif-italic text-gold">obsessively</span>.
            </p>
            <p>
              We're UKALA regulated, AML supervised and a member of the Property Redress Scheme. Company
              registered in England & Wales, No. 12573227.
            </p>
          </div>
          <aside className="md:col-span-5 space-y-6">
            <Stat k="Properties under management" v="120+" />
            <Stat k="Avg. days to let" v="9" />
            <Stat k="International markets" v="2" />
            <Stat k="Client satisfaction" v="98%" />
          </aside>
        </div>
      </main>
      <Footer />
    </div>
  );
}

function Stat({ k, v }: { k: string; v: string }) {
  return (
    <div className="border-t border-border/60 pt-4">
      <div className="font-display text-5xl text-gold">{v}</div>
      <div className="eyebrow text-muted-foreground mt-1">{k}</div>
    </div>
  );
}
