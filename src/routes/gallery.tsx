import { createFileRoute, Link } from "@tanstack/react-router";
import { MessageCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { GalleryGrid } from "@/components/GalleryGrid";
import { waLink } from "@/lib/site";

import heroEditorialEmerald from "@/assets/hero-editorial-emerald.jpg";
import ctaEditorialOlive from "@/assets/cta-editorial-olive.jpg";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Mehndi Gallery | Punam Mehandi Art's" },
      {
        name: "description",
        content:
          "Browse bridal, Arabic, traditional, minimal, engagement, baby shower and festival mehndi designs by Punam Mehandi Art's in Akola.",
      },
      { property: "og:title", content: "Mehndi Gallery | Punam Mehandi Art's" },
      {
        property: "og:description",
        content: "A collection of bridal, Arabic, traditional and celebration mehndi designs.",
      },
    ],
  }),
  component: Gallery,
});

function Gallery() {
  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="Every Design Tells a Story"
        subtitle="Explore our collection of bridal, Arabic, traditional and celebration mehndi designs."
        image={heroEditorialEmerald}
        imageAlt="Detailed royal bridal mehndi design by Punam Mehandi Art's"
      />

      <section className="motif-bg section-y bg-background">
        <div className="container-luxe">
          <GalleryGrid />
        </div>
      </section>

      <section className="relative isolate overflow-hidden section-y mb-10 sm:mb-16 md:mb-20">
        <div className="absolute inset-0 -z-20 overflow-hidden bg-neutral-950">
          <img
            src={ctaEditorialOlive}
            alt="Punam Mehandi Art's olive silk bridal mehndi"
            loading="lazy"
            className="hero-kenburns size-full object-cover object-center"
          />
        </div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-neutral-950/75 via-neutral-950/50 to-neutral-950/85" />
        <div className="container-luxe text-center">
          <Reveal className="mx-auto max-w-2xl">
            <span className="eyebrow eyebrow-center">Loved a design?</span>
            <h2 className="mt-5 text-3xl leading-tight text-ivory sm:text-4xl md:text-5xl">
              Book a Similar Design
            </h2>
            <p className="mt-4 text-sm text-ivory/80">
              Share the design you liked and we'll create your own version of it.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <Button asChild variant="onDark" size="luxeLg">
                <Link to="/contact">Book a Similar Design</Link>
              </Button>
              <Button asChild variant="whatsapp" size="luxeLg">
                <a
                  href={waLink(
                    "Hello Punam Mehandi Art's, I liked a design in your gallery and would like to enquire about booking.",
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
