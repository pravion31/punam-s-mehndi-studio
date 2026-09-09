import { Link } from "@tanstack/react-router";
import { Check } from "lucide-react";
import type { Pkg } from "@/lib/content";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function PackageCard({ pkg }: { pkg: Pkg }) {
  return (
    <div
      className={cn(
        "card-luxe relative flex h-full flex-col p-6 md:p-8",
        pkg.popular && "border-accent bg-wine-deep text-ivory",
      )}
    >
      {pkg.popular ? (
        <span className="absolute -top-3 left-6 rounded-md bg-accent px-3 py-1 text-[0.6rem] font-bold uppercase tracking-[0.2em] text-accent-foreground">
          Most Popular
        </span>
      ) : null}

      <h3
        className={cn(
          "font-display text-2xl md:text-3xl",
          pkg.popular ? "text-ivory" : "text-primary",
        )}
      >
        {pkg.name}
      </h3>
      <p
        className={cn(
          "mt-4 text-[0.62rem] font-semibold uppercase tracking-[0.24em]",
          pkg.popular ? "text-accent" : "text-muted-foreground",
        )}
      >
        Starting From
      </p>
      <p
        className={cn(
          "mt-1 font-display text-4xl md:text-5xl",
          pkg.popular ? "text-accent" : "text-primary",
        )}
      >
        {pkg.price}
      </p>
      {pkg.note ? (
        <p className={cn("mt-1 text-xs", pkg.popular ? "text-ivory/55" : "text-muted-foreground")}>
          {pkg.note}
        </p>
      ) : null}

      <div className={cn("gold-rule my-6", pkg.popular && "opacity-70")} />

      <ul className="flex-1 space-y-3">
        {pkg.features.map((f) => (
          <li key={f} className="flex gap-3 text-sm">
            <Check className="mt-0.5 size-4 shrink-0 text-accent" />
            <span className={pkg.popular ? "text-ivory/80" : "text-foreground/80"}>{f}</span>
          </li>
        ))}
      </ul>

      <Button
        asChild
        variant={pkg.popular ? "gold" : "outlineLuxe"}
        size="luxe"
        className="mt-8 w-full"
      >
        <Link to="/contact">{pkg.cta}</Link>
      </Button>
    </div>
  );
}
