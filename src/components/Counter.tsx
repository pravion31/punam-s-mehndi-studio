import { useEffect, useRef, useState } from "react";

type Props = { value: number; suffix?: string; label: string };

export function Counter({ value, suffix = "+", label }: Props) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [n, setN] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setN(value);
      return;
    }
    let raf = 0;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        const start = performance.now();
        const dur = 1600;
        const tick = (t: number) => {
          const p = Math.min((t - start) / dur, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          setN(Math.round(value * eased));
          if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value]);

  return (
    <div ref={ref} className="card-luxe px-2.5 py-4 sm:px-5 sm:py-6 text-center">
      <p className="font-display text-2xl sm:text-4xl md:text-5xl text-primary">
        {n}
        <span className="text-accent">{suffix}</span>
      </p>
      <p className="mt-1.5 sm:mt-2 text-[0.55rem] sm:text-[0.65rem] font-semibold uppercase tracking-[0.14em] sm:tracking-[0.2em] text-muted-foreground">
        {label}
      </p>
    </div>
  );
}
