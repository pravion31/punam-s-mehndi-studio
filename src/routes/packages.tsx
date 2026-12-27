import { createFileRoute, Link } from "@tanstack/react-router";
import { MessageCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { PackageCard } from "@/components/PackageCard";
import { PACKAGES } from "@/lib/content";
import { waLink } from "@/lib/site";

import heroEditorialSage from "@/assets/hero-editorial-sage.jpg";
import heroEditorialTeal from "@/assets/hero-editorial-teal.jpg";

export const Route = createFileRoute("/packages")({
  head: () => ({
    meta: [
      { title: "Mehndi Packages | Punam Mehandi Art's" },
      {
        name: "description",
        content:
          "Mehndi packages in Akola — Arabic from ₹400, engagement and baby shower from ₹2,000, bridal from ₹4,000, plus custom group and event quotes.",
      },
      { property: "og:title", content: "Mehndi Packages | Punam Mehandi Art's" },
      {
        property: "og:description",
        content: "Starting prices for bridal, engagement, baby shower, Arabic and group mehndi.",
      },
    ],
  }),
  component: Packages,
});

function Packages() {
  return (
    <>
      <PageHero
        eyebrow="Packages"
        title="Packages Designed Around Your Celebration"
        subtitle="Choose a starting package or contact us for a personalized quote."
        image={heroEditorialSage}
        imageAlt="Bridal mehndi package design by Punam Mehandi Art's"
      />

      <section className="motif-bg section-y bg-background">
        <div className="container-luxe">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PACKAGES.map((p, i) => (
              <Reveal key={p.name} delay={(i % 3) * 110} className="h-full">
                <PackageCard pkg={p} />
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-14 rounded-lg border border-accent/30 bg-secondary/60 p-7 text-center md:p-9">
            <p className="text-[0.62rem] font-semibold uppercase tracking-[0.24em] text-accent">
              Pricing note
            </p>
            <p className="mx-auto mt-4 max-w-3xl text-sm leading-relaxed text-muted-foreground">
              Prices shown are starting prices. Final pricing depends on design complexity,
              coverage, number of people, event location and customization requirements.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="relative isolate overflow-hidden section-y mb-10 sm:mb-16 md:mb-20">
        <div className="absolute inset-0 -z-20 overflow-hidden bg-neutral-950">
          <img
            src={heroEditorialTeal}
            alt="Punam Mehandi Art's slate teal bridal mehndi"
            loading="lazy"
            className="hero-kenburns size-full object-cover object-center"
          />
        </div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-neutral-950/75 via-neutral-950/50 to-neutral-950/85" />
        <div className="container-luxe text-center">
          <Reveal className="mx-auto max-w-2xl">
            <span className="eyebrow eyebrow-center">Not sure which one?</span>
            <h2 className="mt-5 text-3xl leading-tight text-ivory sm:text-4xl md:text-5xl">
              Get a Quote Made for Your Event
            </h2>
            <p className="mt-4 text-sm text-ivory/80">
              Share your occasion, date and guest count and we'll suggest the right package.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <Button asChild variant="onDark" size="luxeLg">
                <Link to="/contact">Request Booking</Link>
              </Button>
              <Button asChild variant="whatsapp" size="luxeLg">
                <a
                  href={waLink(
                    "Hello Punam Mehandi Art's, I would like a quote for a mehndi package.",
                  )}
                  target="_blank"
                  rel="noreferrer"
                >
                  <MessageCircle className="size-4" />
                  Chat on WhatsApp
                </a>
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
