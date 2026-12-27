import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { BRAND, NAV_LINKS } from "@/lib/site";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500 [transition-timing-function:var(--ease-luxe)]",
        scrolled || open
          ? "border-b border-accent/20 bg-cream/95 backdrop-blur-xl shadow-[0_10px_40px_-30px_oklch(0.312_0.093_5.6/0.6)]"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <div className="container-luxe flex h-16 items-center justify-between gap-3 md:h-20 md:gap-4">
        <Link to="/" className="group flex min-w-0 flex-col leading-none" onClick={() => setOpen(false)}>
          <span
            className={cn(
              "truncate font-display text-base tracking-tight transition-colors sm:text-lg md:text-2xl",
              scrolled || open ? "text-primary" : "text-ivory",
            )}
          >
            {BRAND}
          </span>
          <span className="mt-1 text-[0.52rem] font-semibold uppercase tracking-[0.24em] text-accent sm:text-[0.55rem] sm:tracking-[0.32em]">
            Mehndi Artist · Akola
          </span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className={cn(
                "relative text-[0.78rem] font-medium uppercase tracking-[0.16em] transition-colors after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-0 after:bg-accent after:transition-all after:duration-500 hover:after:w-full",
                scrolled || open ? "text-foreground/75 hover:text-primary" : "text-ivory/80 hover:text-ivory",
              )}
              activeProps={{ className: scrolled || open ? "text-primary after:w-full" : "text-accent after:w-full" }}
              activeOptions={{ exact: l.to === "/" }}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button asChild variant={scrolled || open ? "luxe" : "onDark"} size="luxe" className="hidden sm:inline-flex">
            <Link to="/contact">Book Now</Link>
          </Button>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className={cn(
              "inline-flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-md border transition-colors lg:hidden",
              scrolled || open
                ? "border-accent/40 text-primary hover:bg-secondary"
                : "border-ivory/35 bg-transparent text-ivory hover:border-ivory hover:text-ivory",
            )}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      <div
        className={cn(
          "overflow-hidden border-t border-accent/15 bg-cream/95 backdrop-blur-xl transition-[max-height,opacity] duration-500 [transition-timing-function:var(--ease-luxe)] lg:hidden",
          open ? "max-h-[32rem] opacity-100" : "max-h-0 opacity-0",
        )}
      >
        <nav className="container-luxe flex flex-col py-4">
          {NAV_LINKS.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              onClick={() => setOpen(false)}
              className="border-b border-border/60 py-3.5 text-sm uppercase tracking-[0.18em] text-foreground/80 transition-colors hover:text-primary"
              activeProps={{ className: "text-primary" }}
              activeOptions={{ exact: l.to === "/" }}
            >
              {l.label}
            </Link>
          ))}
          <Button asChild variant="luxe" size="luxe" className="mt-5 w-full">
            <Link to="/contact" onClick={() => setOpen(false)}>
              Book Now
            </Link>
          </Button>
        </nav>
      </div>
    </header>
  );
}
