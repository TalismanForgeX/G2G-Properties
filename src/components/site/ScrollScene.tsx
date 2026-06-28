import { type ReactNode, useEffect, useRef, useState } from "react";

export default function ScrollScene({
  image,
  eyebrow,
  title,
  children,
  align = "left",
}: {
  image: string;
  eyebrow: string;
  title: ReactNode;
  children?: ReactNode;
  align?: "left" | "right" | "center";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = 1 - (rect.top + rect.height / 2) / (vh + rect.height / 2);
      setProgress(Math.max(0, Math.min(1, p)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scale = 1.15 - progress * 0.15;
  const y = (progress - 0.5) * 40;
  const opacity = 0.45 + progress * 0.35;

  const alignClass =
    align === "center"
      ? "items-center text-center"
      : align === "right"
        ? "items-end text-right"
        : "items-start text-left";

  return (
    <section ref={ref} className="relative h-[100vh] w-full overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center transition-none"
        style={{
          backgroundImage: `url(${image})`,
          transform: `scale(${scale}) translateY(${y}px)`,
          filter: `brightness(${opacity})`,
        }}
        aria-hidden
      />
      <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/10 to-background" />
      <div className={`relative z-10 flex h-full flex-col justify-end px-5 pb-16 md:px-12 md:pb-24 ${alignClass}`}>
        <div className="max-w-2xl">
          <div className="eyebrow text-gold mb-4">{eyebrow}</div>
          <h2 className="display-lg text-white">{title}</h2>
          {children && <div className="mt-6 text-foreground/85 max-w-lg text-base md:text-lg leading-relaxed">{children}</div>}
        </div>
      </div>
    </section>
  );
}
