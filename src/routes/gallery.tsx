import { createFileRoute, Link } from "@tanstack/react-router";
import { MessageCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { GalleryGrid } from "@/components/GalleryGrid";
import { waLink } from "@/lib/site";

import bridal2 from "@/assets/bridal-2.jpg";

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
        image={bridal2}
        imageAlt="Detailed bridal mehndi design with bride motif"
      />

      <section className="motif-bg section-y bg-background">
        <div className="container-luxe">
          <GalleryGrid />
        </div>
      </section>

      <section className="section-y bg-wine-deep">
        <div className="container-luxe text-center">
          <Reveal className="mx-auto max-w-2xl">
            <span className="eyebrow eyebrow-center">Loved a design?</span>
            <h2 className="mt-5 text-3xl leading-tight text-ivory sm:text-4xl md:text-5xl">
              Book a Similar Design
            </h2>
            <p className="mt-4 text-sm text-ivory/70">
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
