import { useCallback, useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { GALLERY, GALLERY_CATEGORIES, type GalleryItem } from "@/lib/gallery-data";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

type Props = {
  items?: GalleryItem[];
  categories?: readonly string[];
  showFilters?: boolean;
};

export function GalleryGrid({
  items = GALLERY,
  categories = GALLERY_CATEGORIES,
  showFilters = true,
}: Props) {
  const [active, setActive] = useState<string>("All");
  const [index, setIndex] = useState<number | null>(null);

  const filtered = useMemo(
    () => (active === "All" ? items : items.filter((i) => i.category === active)),
    [items, active],
  );

  const close = useCallback(() => setIndex(null), []);
  const next = useCallback(
    () => setIndex((i) => (i === null ? i : (i + 1) % filtered.length)),
    [filtered.length],
  );
  const prev = useCallback(
    () => setIndex((i) => (i === null ? i : (i - 1 + filtered.length) % filtered.length)),
    [filtered.length],
  );

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [index, close, next, prev]);

  const current = index === null ? null : filtered[index];

  return (
    <div>
      {showFilters ? (
        <Reveal className="mb-10 flex flex-wrap justify-center gap-2 md:mb-14 md:gap-3">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => {
                setActive(c);
                setIndex(null);
              }}
              className={cn(
                "rounded-md border px-4 py-2 text-[0.68rem] font-semibold uppercase tracking-[0.16em] transition-all duration-500 [transition-timing-function:var(--ease-luxe)]",
                active === c
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-accent/35 bg-transparent text-foreground/70 hover:border-accent hover:text-primary",
              )}
            >
              {c}
            </button>
          ))}
        </Reveal>
      ) : null}

      <div className="grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
        {filtered.map((item, i) => (
          <Reveal key={item.id} delay={(i % 4) * 80} className="h-full">
            <button
              type="button"
              onClick={() => setIndex(i)}
              className="card-luxe zoom-media group relative flex h-full w-full flex-col overflow-hidden rounded-2xl border border-accent/25 bg-card p-2.5 sm:p-3 text-left transition-all duration-500 hover:-translate-y-1 hover:border-accent hover:shadow-[var(--shadow-lift)]"
            >
              {/* Image Container with Consistent Aspect Ratio */}
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-cream/60">
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  className="size-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-106"
                />
                {/* Subtle hover gradient overlay */}
                <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-wine-deep/60 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                {/* Category / Featured Pill */}
                <div className="absolute top-2.5 left-2.5 z-10 flex items-center gap-1">
                  <span className="rounded-full border border-accent/40 bg-wine-deep/85 px-2.5 py-0.5 text-[0.52rem] font-bold uppercase tracking-[0.16em] text-[#F3C87A] backdrop-blur-md shadow-xs">
                    {item.tag || item.category}
                  </span>
                </div>
              </div>

              {/* Card Info Footer */}
              <div className="flex flex-1 flex-col justify-between gap-1 px-1 pt-3 pb-1">
                <div className="min-w-0">
                  <p className="text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-accent">
                    {item.category}
                  </p>
                  <h3 className="truncate font-display text-base font-semibold text-primary">
                    {item.title}
                  </h3>
                </div>
                <span className="text-[0.62rem] font-medium text-muted-foreground/80">
                  {item.type}
                </span>
              </div>
            </button>
          </Reveal>
        ))}
      </div>

      {current ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={current.title}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-wine-deep/95 p-4 backdrop-blur-sm"
          onClick={close}
        >
          <button
            type="button"
            aria-label="Close"
            onClick={close}
            className="absolute top-4 right-4 inline-flex size-11 items-center justify-center rounded-md border border-accent/40 text-ivory transition-colors hover:bg-accent hover:text-accent-foreground"
          >
            <X className="size-5" />
          </button>

          <button
            type="button"
            aria-label="Previous design"
            onClick={(e) => {
              e.stopPropagation();
              prev();
            }}
            className="absolute left-2 inline-flex size-11 items-center justify-center rounded-md border border-accent/40 text-ivory transition-colors hover:bg-accent hover:text-accent-foreground md:left-6"
          >
            <ChevronLeft className="size-5" />
          </button>
          <button
            type="button"
            aria-label="Next design"
            onClick={(e) => {
              e.stopPropagation();
              next();
            }}
            className="absolute right-2 inline-flex size-11 items-center justify-center rounded-md border border-accent/40 text-ivory transition-colors hover:bg-accent hover:text-accent-foreground md:right-6"
          >
            <ChevronRight className="size-5" />
          </button>

          <figure
            className="max-h-[86vh] w-full max-w-3xl overflow-hidden text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={current.src}
              alt={current.alt}
              className="mx-auto max-h-[68vh] w-auto max-w-full rounded-md object-contain"
            />
            <figcaption className="mt-5">
              <span className="text-[0.62rem] font-semibold uppercase tracking-[0.26em] text-accent">
                {current.category}
              </span>
              <p className="mt-2 font-display text-2xl text-ivory">{current.title}</p>
              <p className="mt-1 text-sm text-ivory/60">{current.type}</p>
            </figcaption>
          </figure>
        </div>
      ) : null}
    </div>
  );
}
