import { type ListingType } from "@/data/properties";

const options: { id: "all" | ListingType; label: string }[] = [
  { id: "all", label: "All" },
  { id: "rent", label: "To Rent" },
  { id: "sale", label: "For Sale" },
  { id: "short", label: "Short Term" },
  { id: "international", label: "International" },
];

export default function TypeFilter({
  value,
  onChange,
}: {
  value: "all" | ListingType;
  onChange: (v: "all" | ListingType) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((o) => {
        const active = value === o.id;
        return (
          <button
            key={o.id}
            onClick={() => onChange(o.id)}
            className={`rounded-full border px-4 py-2 text-xs uppercase tracking-widest transition-all ${
              active
                ? "border-gold bg-gold text-ink"
                : "border-border text-foreground/70 hover:border-gold/60 hover:text-foreground"
            }`}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}
