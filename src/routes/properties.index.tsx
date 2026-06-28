import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import PropertyCard from "@/components/site/PropertyCard";
import TypeFilter from "@/components/site/TypeFilter";
import { properties, type ListingType } from "@/data/properties";

export const Route = createFileRoute("/properties/")({
  head: () => ({
    meta: [
      { title: "Properties — G2G Properties" },
      {
        name: "description",
        content: "All 10 G2G listings: London rentals, sales, short term stays and international investment.",
      },
      { property: "og:title", content: "G2G Properties — All Listings" },
      {
        property: "og:description",
        content: "Browse every G2G listing across London, Cyprus and Turkey.",
      },
    ],
  }),
  component: PropertiesList,
});

function PropertiesList() {
  const [filter, setFilter] = useState<"all" | ListingType>("all");
  const filtered = useMemo(
    () => (filter === "all" ? properties : properties.filter((p) => p.type === filter)),
    [filter],
  );

  return (
    <div className="bg-background text-foreground min-h-screen">
      <Header />
      <main className="mx-auto max-w-[1600px] px-5 md:px-12 pt-32 md:pt-40 pb-24">
        <div className="reveal mb-10">
          <div className="eyebrow text-gold mb-4">Currently available</div>
          <h1 className="display-lg max-w-3xl">
            Every G2G <span className="serif-italic text-gold">home</span>.
          </h1>
          <p className="mt-6 max-w-xl text-muted-foreground">
            Ten handpicked properties across London, Cyprus and Turkey. Filter by type, click any card for the
            full detail page.
          </p>
        </div>

        <div className="mb-10 flex items-center justify-between gap-4 flex-wrap">
          <TypeFilter value={filter} onChange={setFilter} />
          <div className="text-xs text-muted-foreground">
            {filtered.length} {filtered.length === 1 ? "result" : "results"}
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p, i) => (
            <PropertyCard key={p.id} p={p} index={i} />
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
