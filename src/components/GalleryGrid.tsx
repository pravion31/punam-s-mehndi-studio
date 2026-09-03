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

      <div className="columns-2 gap-3 md:columns-3 md:gap-5 lg:columns-4">
        {filtered.map((item, i) => (
          <Reveal key={item.id} delay={(i % 4) * 90} className="mb-3 break-inside-avoid md:mb-5">
            <button
              type="button"
              onClick={() => setIndex(i)}
              className="zoom-media group relative block w-full overflow-hidden rounded-md border border-accent/20 bg-secondary text-left"
            >
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                className="block w-full object-cover"
              />
              <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-wine-deep/85 via-wine-deep/10 to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
              <span className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-3 p-4 opacity-0 transition-all duration-700 [transition-timing-function:var(--ease-luxe)] group-hover:translate-y-0 group-hover:opacity-100">
                <span className="block text-[0.6rem] font-semibold uppercase tracking-[0.22em] text-accent">
                  {item.category}
                </span>
                <span className="mt-1 block font-display text-lg text-ivory">{item.title}</span>
              </span>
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
