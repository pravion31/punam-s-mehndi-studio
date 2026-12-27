import { createFileRoute, Link } from "@tanstack/react-router";
import { Check, MessageCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { waLink } from "@/lib/site";
import { cn } from "@/lib/utils";

import m1 from "@/assets/m1.png";
import m2 from "@/assets/m2.png";
import m3 from "@/assets/m3.png";
import m4 from "@/assets/m4.png";
import m5 from "@/assets/m5.png";
import m6 from "@/assets/m6.png";
import m7 from "@/assets/m7.png";
import heroEditorialTeal from "@/assets/hero-editorial-teal.jpg";
import ctaEditorialIndigo from "@/assets/cta-editorial-indigo.jpg";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Mehndi Services | Punam Mehandi Art's" },
      {
        name: "description",
        content:
          "Bridal mehndi from ₹4,000, Arabic from ₹400, engagement and baby shower from ₹2,000, plus festival, haldi, birthday and group mehndi in Akola.",
      },
      { property: "og:title", content: "Mehndi Services | Punam Mehandi Art's" },
      {
        property: "og:description",
        content: "Explore our services and find the perfect mehndi style for your celebration.",
      },
    ],
  }),
  component: Services,
});

type Service = {
  id: string;
  title: string;
  price?: string;
  desc: string;
  features: string[];
  img: string;
  alt: string;
  primaryCta: string;
  waMessage: string;
};

const SERVICES: Service[] = [
  {
    id: "bridal",
    title: "Bridal Mehndi",
    price: "₹4,000",
    desc: "The centrepiece of your wedding celebrations — a design planned around your outfit, your jewellery and your story, applied with the patience that fine bridal work needs.",
    features: [
      "Full hand designs",
      "Arms coverage options",
      "Bridal feet",
      "Personalized motifs",
      "Bride and groom initials",
      "Wedding story elements",
      "Traditional patterns",
      "Custom references",
    ],
    img: m2,
    alt: "Bridal mehndi design by Punam Mehandi Art's",
    primaryCta: "Get Bridal Quote",
    waMessage:
      "Hello Punam Mehandi Art's, I would like a quote for bridal mehndi.",
  },
  {
    id: "arabic",
    title: "Arabic Mehndi",
    price: "₹400",
    desc: "Bold, flowing strokes with graceful open space — beautiful in photographs and quick enough for guests, festivals and last-minute celebrations.",
    features: [
      "Bold floral patterns",
      "Elegant negative space",
      "Flowing Arabic patterns",
      "Quick yet beautiful designs",
    ],
    img: m6,
    alt: "Modern Arabic mehndi floral design by Punam Mehandi Art's",
    primaryCta: "Book Arabic Mehndi",
    waMessage: "Hello Punam Mehandi Art's, I would like to book Arabic mehndi.",
  },
  {
    id: "engagement",
    title: "Engagement Mehndi",
    price: "₹2,000",
    desc: "Designs made for the ring — clean patterns that frame your hands beautifully in every close-up photograph of your engagement day.",
    features: [
      "Elegant hand designs",
      "Ring ceremony designs",
      "Minimal or detailed options",
      "Personalized initials",
    ],
    img: m3,
    alt: "Engagement mehndi design by Punam Mehandi Art's",
    primaryCta: "Book Engagement Mehndi",
    waMessage: "Hello Punam Mehandi Art's, I would like to book engagement mehndi.",
  },
  {
    id: "baby-shower",
    title: "Baby Shower Mehndi",
    price: "₹2,000",
    desc: "Gentle, meaningful designs for your godh bharai, with sweet motifs that celebrate the little one on the way.",
    features: [
      "Baby footprints",
      "Motherhood themes",
      "Cute baby motifs",
      "Personalized designs",
    ],
    img: m5,
    alt: "Baby shower mehndi with delicate motifs by Punam Mehandi Art's",
    primaryCta: "Book Baby Shower Mehndi",
    waMessage: "Hello Punam Mehandi Art's, I would like to book baby shower mehndi.",
  },
  {
    id: "festival",
    title: "Festival Mehndi",
    desc: "Festive designs applied in comfortable sittings, at home or at your gathering, so your hands are ready before the celebrations begin.",
    features: [
      "Teej",
      "Karwa Chauth",
      "Diwali",
      "Raksha Bandhan",
      "Eid",
      "Navratri",
      "Other Festivals",
    ],
    img: m7,
    alt: "Festival mehndi design by Punam Mehandi Art's",
    primaryCta: "Get Quote",
    waMessage: "Hello Punam Mehandi Art's, I would like a quote for festival mehndi.",
  },
  {
    id: "haldi",
    title: "Haldi & Wedding Functions",
    desc: "Mehndi for everyone in the wedding party, planned around your function timings so no one is left waiting on the big days.",
    features: ["Bride", "Sisters", "Bridesmaids", "Family", "Guests"],
    img: m4,
    alt: "Haldi ceremony mehndi design by Punam Mehandi Art's",
    primaryCta: "Get Quote",
    waMessage:
      "Hello Punam Mehandi Art's, I would like a quote for haldi and wedding function mehndi.",
  },
  {
    id: "birthday",
    title: "Birthday & Family Functions",
    desc: "Simple and elegant designs for celebrations at home — pretty enough for photographs and quick enough to fit into a busy day.",
    features: [
      "Simple elegant designs",
      "Minimal or medium coverage",
      "Suitable for all ages",
      "Quick sittings",
    ],
    img: m1,
    alt: "Delicate family celebration mehndi design by Punam Mehandi Art's",
    primaryCta: "Get Quote",
    waMessage:
      "Hello Punam Mehandi Art's, I would like a quote for birthday / family function mehndi.",
  },
  {
    id: "group",
    title: "Group / Event Booking",
    desc: "For occasions where many hands need mehndi — designs are varied so every guest gets something of their own, managed within your event schedule.",
    features: [
      "Wedding guests",
      "Private events",
      "College events",
      "Corporate functions",
      "Family gatherings",
    ],
    img: m2,
    alt: "Group event mehndi designs by Punam Mehandi Art's",
    primaryCta: "Request Group Quote",
    waMessage: "Hello Punam Mehandi Art's, I would like a group / event mehndi quote.",
  },
];

function Services() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Mehndi for Every Beautiful Moment"
        subtitle="Explore our services and find the perfect mehndi style for your celebration."
        image={heroEditorialTeal}
        imageAlt="Detailed royal bridal mehndi design by Punam Mehandi Art's"
      />

      <section className="motif-bg bg-background pt-16 pb-4 md:pt-24">
        <div className="container-luxe">
          <SectionHeading
            eyebrow="What we offer"
            title="Designs for Every Kind of Celebration"
            subtitle="Starting prices are shown where available. Final pricing depends on design complexity, coverage and location."
          />
        </div>
      </section>

      {SERVICES.map((s, i) => (
        <section
          key={s.id}
          id={s.id}
          className={cn("section-y overflow-x-hidden", i % 2 === 0 ? "bg-background" : "bg-ivory")}
        >
          <Reveal
            direction={i % 2 === 0 ? "left" : "right"}
            className="container-luxe grid items-center gap-10 lg:grid-cols-2 lg:gap-16"
          >
            <div className={cn(i % 2 === 1 && "lg:order-2")}>
              <div className="zoom-media overflow-hidden rounded-lg border border-accent/25">
                <img
                  src={s.img}
                  alt={s.alt}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover lg:aspect-[4/5]"
                />
              </div>
            </div>

            <div className={cn(i % 2 === 1 && "lg:order-1")}>
              <span className="eyebrow">{`0${i + 1}`}</span>
              <h2 className="mt-4 text-3xl leading-tight text-primary sm:text-4xl md:text-5xl">
                {s.title}
              </h2>
              {s.price ? (
                <p className="mt-4 text-sm text-muted-foreground">
                  Starting from{" "}
                  <span className="font-display text-3xl text-primary align-middle">{s.price}</span>
                </p>
              ) : null}
              <p className="mt-5 text-sm leading-relaxed text-muted-foreground md:text-base">
                {s.desc}
              </p>

              <ul className="mt-7 grid gap-2.5 sm:grid-cols-2">
                {s.features.map((f) => (
                  <li key={f} className="flex gap-2.5 text-sm text-foreground/80">
                    <Check className="mt-0.5 size-4 shrink-0 text-accent" />
                    {f}
                  </li>
                ))}
              </ul>

              <div className="mt-9 flex flex-wrap gap-3">
                <Button asChild variant="luxe" size="luxe">
                  <Link to="/contact">{s.primaryCta}</Link>
                </Button>
                <Button asChild variant="whatsapp" size="luxe">
                  <a href={waLink(s.waMessage)} target="_blank" rel="noreferrer">
                    <MessageCircle className="size-4" />
                    Chat on WhatsApp
                  </a>
                </Button>
              </div>
            </div>
          </Reveal>
        </section>
      ))}

      <section className="relative isolate overflow-hidden section-y mb-10 sm:mb-16 md:mb-20">
        <div className="absolute inset-0 -z-20 overflow-hidden bg-neutral-950">
          <img
            src={ctaEditorialIndigo}
            alt="Punam Mehandi Art's indigo silk bridal mehndi"
            loading="lazy"
            className="hero-kenburns size-full object-cover object-center"
          />
        </div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-neutral-950/75 via-neutral-950/50 to-neutral-950/85" />
        <div className="container-luxe text-center">
          <Reveal className="mx-auto max-w-2xl">
            <span className="eyebrow eyebrow-center">Ready when you are</span>
            <h2 className="mt-5 text-3xl leading-tight text-ivory sm:text-4xl md:text-5xl">
              Tell Us About Your Celebration
            </h2>
            <p className="mt-4 text-sm text-ivory/80">
              Share your date and occasion, and we'll send across the right quote.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <Button asChild variant="onDark" size="luxeLg">
                <Link to="/contact">Request Booking</Link>
              </Button>
              <Button asChild variant="outlineGold" size="luxeLg">
                <Link to="/packages">View Packages</Link>
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
