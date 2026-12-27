import { createFileRoute, Link } from "@tanstack/react-router";
import { Heart, Palette, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { Counter } from "@/components/Counter";
import { BRAND } from "@/lib/site";

import m1 from "@/assets/m1.png";
import m4 from "@/assets/m4.png";
import ctaEditorialEmerald from "@/assets/cta-editorial-emerald.jpg";
import pageHeroSlateBlue from "@/assets/page-hero-slate-blue.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Punam Mehandi Art's" },
      {
        name: "description",
        content:
          "Meet Punam — a mehndi artist in Akola creating personalized bridal, engagement, baby shower and festival mehndi designs with tradition and detail.",
      },
      { property: "og:title", content: "About Punam Mehandi Art's" },
      {
        property: "og:description",
        content:
          "The story, philosophy and specialities behind Punam Mehandi Art's in Akola, Maharashtra.",
      },
    ],
  }),
  component: About,
});

const PHILOSOPHY = [
  {
    icon: Sparkles,
    title: "Tradition",
    desc: "Classic Indian motifs — paisleys, florals, mandalas and jaali work — applied the traditional way, with respect for the craft that has been part of our celebrations for generations.",
  },
  {
    icon: Palette,
    title: "Creativity",
    desc: "Every celebration is different, so no two designs are copied. Patterns are composed freshly around your outfit, your jewellery and the mood of your event.",
  },
  {
    icon: Heart,
    title: "Personalization",
    desc: "Names, initials, wedding motifs or a small detail that means something only to you — the little personal touches are what make a design truly yours.",
  },
];

const SPECIALTIES = [
  "Bridal Mehndi",
  "Arabic Mehndi",
  "Traditional Mehndi",
  "Minimal Mehndi",
  "Engagement Mehndi",
  "Baby Shower Designs",
  "Festival Mehndi",
  "Custom Designs",
];

function About() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="The Artist Behind the Art"
        subtitle="Creating elegant mehndi designs inspired by tradition, creativity and beautiful celebrations."
        image={pageHeroSlateBlue}
        imageAlt="Royal bridal mehndi art by Punam Mehandi Art's"
      />

      {/* Artist story */}
      <section className="motif-bg section-y bg-background">
        <div className="container-luxe grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <div className="zoom-media overflow-hidden rounded-lg border border-accent/25">
              <img
                src={m4}
                alt="Traditional mehndi design by Punam Mehandi Art's"
                loading="lazy"
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
          </Reveal>
          <div>
            <SectionHeading
              align="left"
              eyebrow="My Story"
              title="A Passion Turned Into Beautiful Art"
            />
            <div className="mt-6 space-y-5 text-sm leading-relaxed text-muted-foreground md:text-base">
              <p>
                {BRAND} began the way most beautiful things do — with a cone of henna, a family
                function and a lot of curiosity. What started as designs for cousins and neighbours
                slowly grew into something Punam practises every day, with the patience that fine
                mehndi work demands.
              </p>
              <p>
                Based in Kanehri Saraf, Akola, Punam works closely with brides, mothers-to-be and
                families across the city and nearby areas. Each booking begins with a simple
                conversation about your occasion, your outfit and the kind of patterns you love, so
                the design feels made for you rather than picked from a book.
              </p>
              <p>
                Whether it is a full bridal set that takes hours of detailing or a quick, elegant
                Arabic design for a festival evening, the intention stays the same — clean lines,
                thoughtful composition and a comfortable, unhurried experience on your special day.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="section-y bg-ivory">
        <div className="container-luxe">
          <SectionHeading
            eyebrow="Philosophy"
            title="Tradition. Creativity. Personal Touch."
            subtitle="Three things shape every design that leaves these hands."
          />
          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {PHILOSOPHY.map((p, i) => (
              <Reveal key={p.title} delay={i * 120}>
                <article className="card-luxe h-full p-7">
                  <span className="inline-flex size-12 items-center justify-center rounded-md border border-accent/40 text-accent">
                    <p.icon className="size-5" />
                  </span>
                  <h3 className="mt-5 font-display text-2xl text-primary">{p.title}</h3>
                  <div className="gold-rule my-4 w-14" />
                  <p className="text-sm leading-relaxed text-muted-foreground">{p.desc}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Specialties */}
      <section className="section-y bg-cream">
        <div className="container-luxe">
          <SectionHeading
            eyebrow="Specialities"
            title="Styles I Work With"
            subtitle="A range of styles for weddings, ceremonies and everyday celebrations."
          />
          <div className="mt-12 flex flex-wrap justify-center gap-3">
            {SPECIALTIES.map((s, i) => (
              <Reveal key={s} delay={(i % 4) * 80}>
                <span className="inline-flex items-center rounded-md border border-accent/35 bg-card px-5 py-3 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-primary shadow-[var(--shadow-soft)]">
                  {s}
                </span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Experience numbers */}
      <section className="section-y bg-background">
        <div className="container-luxe">
          <SectionHeading eyebrow="Experience" title="A Few Numbers" />
          <div className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
            <Counter value={100} label="Happy Clients" />
            <Counter value={15} label="Bridal Bookings" />
            <Counter value={80} label="Events Covered" />
            <Counter value={8} label="Design Styles" />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative isolate overflow-hidden py-24 md:py-32 mb-10 sm:mb-16 md:mb-20">
        <div className="absolute inset-0 -z-20 overflow-hidden bg-black">
          <img
            src={ctaEditorialEmerald}
            alt="Punam Mehandi Art's candlelit emerald celebration mehndi"
            loading="lazy"
            className="hero-kenburns size-full object-cover object-[75%_center] md:object-center"
          />
        </div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-neutral-950/75 via-neutral-950/45 to-neutral-950/80" />
        <div className="container-luxe text-center">
          <Reveal className="mx-auto max-w-2xl">
            <span className="eyebrow eyebrow-center text-[#E8BE78]">Let's Talk</span>
            <h2 className="mt-5 text-3xl leading-tight text-ivory drop-shadow-[0_4px_18px_rgba(0,0,0,0.85)] sm:text-4xl md:text-5xl [font-family:'Playfair_Display',var(--font-display),serif]">
              Let's Create Your Mehndi Story
            </h2>
            <Button asChild variant="onDark" size="luxeLg" className="mt-9">
              <Link to="/contact">Book Your Appointment</Link>
            </Button>
          </Reveal>
        </div>
      </section>
    </>
  );
}
