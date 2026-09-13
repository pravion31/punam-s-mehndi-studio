import { createFileRoute, Link } from "@tanstack/react-router";
import { Quote } from "lucide-react";

import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { Stars } from "@/components/TestimonialSlider";
import { TESTIMONIALS } from "@/lib/content";

import family1 from "@/assets/family-1.jpg";

export const Route = createFileRoute("/reviews")({
  head: () => ({
    meta: [
      { title: "Client Reviews | Punam Mehandi Art's" },
      {
        name: "description",
        content:
          "Kind words from brides, mothers-to-be and families who chose Punam Mehandi Art's in Akola for their bridal, engagement and festival mehndi.",
      },
      { property: "og:title", content: "Client Reviews | Punam Mehandi Art's" },
      {
        property: "og:description",
        content: "Beautiful designs, beautiful memories — reviews from happy clients.",
      },
    ],
  }),
  component: Reviews,
});

function Reviews() {
  return (
    <>
      <PageHero
        eyebrow="Reviews"
        title="Beautiful Designs. Beautiful Memories."
        subtitle="Kind words from clients who trusted Punam Mehandi Art's for their special moments."
        image={family1}
        imageAlt="Two pairs of hands with matching delicate mehndi designs"
      />

      <section className="motif-bg section-y bg-background">
        <div className="container-luxe">
          <SectionHeading
            eyebrow="Testimonials"
            title="Words From Happy Clients"
            subtitle="Every review below comes from a celebration we were lucky to be part of."
          />
          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {TESTIMONIALS.map((t, i) => (
              <Reveal key={t.name} delay={(i % 3) * 110}>
                <article className="card-luxe relative flex h-full flex-col p-7">
                  <Quote className="absolute top-6 right-6 size-9 text-accent/15" />
                  <Stars />
                  <p className="mt-5 flex-1 text-sm leading-relaxed text-foreground/80">
                    “{t.quote}”
                  </p>
                  <div className="gold-rule my-5 w-14" />
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-sm font-semibold text-primary">{t.name}</p>
                    <span className="rounded-md border border-accent/40 px-2.5 py-1 text-[0.58rem] font-bold uppercase tracking-[0.16em] text-accent">
                      {t.occasion}
                    </span>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-y bg-wine-deep">
        <div className="container-luxe text-center">
          <Reveal className="mx-auto max-w-2xl">
            <span className="eyebrow eyebrow-center">Your turn</span>
            <h2 className="mt-5 text-3xl leading-tight text-ivory sm:text-4xl md:text-5xl">
              Ready for Your Mehndi Moment?
            </h2>
            <Button asChild variant="onDark" size="luxeLg" className="mt-9">
              <Link to="/contact">Book Your Date</Link>
            </Button>
          </Reveal>
        </div>
      </section>
    </>
  );
}
