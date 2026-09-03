import { useEffect, useState } from "react";
import { Quote, Star } from "lucide-react";
import { TESTIMONIALS } from "@/lib/content";
import { cn } from "@/lib/utils";

export function Stars({ tone = "gold" }: { tone?: "gold" | "light" }) {
  return (
    <div className="flex gap-1" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={cn("size-4 fill-current", tone === "gold" ? "text-accent" : "text-accent")}
        />
      ))}
    </div>
  );
}

export function TestimonialSlider() {
  const items = TESTIMONIALS.slice(0, 5);
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setI((v) => (v + 1) % items.length), 5200);
    return () => clearInterval(id);
  }, [paused, items.length]);

  return (
    <div
      className="mx-auto max-w-3xl"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="relative overflow-hidden rounded-lg border border-accent/25 bg-card px-6 py-10 shadow-[var(--shadow-soft)] md:px-12 md:py-14">
        <Quote className="absolute top-6 right-6 size-12 text-accent/15" />
        {items.map((t, idx) => (
          <div
            key={t.name}
            aria-hidden={idx !== i}
            className={cn(
              "transition-all duration-700 [transition-timing-function:var(--ease-luxe)]",
              idx === i
                ? "relative opacity-100 translate-y-0"
                : "pointer-events-none absolute inset-x-6 top-10 opacity-0 translate-y-3 md:inset-x-12",
            )}
          >
            <Stars />
            <p className="mt-5 font-display text-xl leading-relaxed text-primary md:text-2xl">
              “{t.quote}”
            </p>
            <div className="gold-rule my-6 w-16" />
            <p className="text-sm font-semibold tracking-wide text-foreground">{t.name}</p>
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-accent">
              {t.occasion}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-7 flex justify-center gap-2">
        {items.map((t, idx) => (
          <button
            key={t.name}
            type="button"
            aria-label={`Show review ${idx + 1}`}
            onClick={() => setI(idx)}
            className={cn(
              "h-1.5 rounded-full transition-all duration-500",
              idx === i ? "w-8 bg-accent" : "w-2.5 bg-primary/20 hover:bg-primary/40",
            )}
          />
        ))}
      </div>
    </div>
  );
}
