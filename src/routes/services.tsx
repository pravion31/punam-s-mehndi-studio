import { createFileRoute, Link } from "@tanstack/react-router";
import { Check, MessageCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { waLink } from "@/lib/site";
import { cn } from "@/lib/utils";

import heroBridal from "@/assets/hero-bridal.jpg";
import bridal2 from "@/assets/bridal-2.jpg";
import arabic1 from "@/assets/arabic-1.jpg";
import engagement1 from "@/assets/engagement-1.jpg";
import babyshower1 from "@/assets/babyshower-1.jpg";
import festival1 from "@/assets/festival-1.jpg";
import haldi1 from "@/assets/haldi-1.jpg";
import birthday1 from "@/assets/birthday-1.jpg";
import group1 from "@/assets/group-1.jpg";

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
    img: heroBridal,
    alt: "Bridal mehndi design on a bride's hands with gold bangles",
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
    img: arabic1,
    alt: "Arabic mehndi floral design on the back of a hand",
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
    img: engagement1,
    alt: "Engagement mehndi design on a hand wearing a diamond ring",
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
    img: babyshower1,
    alt: "Baby shower mehndi with motherhood motifs",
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
    img: festival1,
    alt: "Festival mehndi on hands holding a brass diya",
    primaryCta: "Get Quote",
    waMessage: "Hello Punam Mehandi Art's, I would like a quote for festival mehndi.",
  },
  {
    id: "haldi",
    title: "Haldi & Wedding Functions",
    desc: "Mehndi for everyone in the wedding party, planned around your function timings so no one is left waiting on the big days.",
    features: ["Bride", "Sisters", "Bridesmaids", "Family", "Guests"],
    img: haldi1,
    alt: "Bride with mehndi at a haldi ceremony",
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
    img: birthday1,
    alt: "Delicate mehndi design for a birthday celebration",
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
    img: group1,
    alt: "Group of guests showing their mehndi designs",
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
        image={bridal2}
        imageAlt="Detailed bridal mehndi design on hands and forearms"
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
          className={cn("section-y", i % 2 === 0 ? "bg-background" : "bg-ivory")}
        >
          <div className="container-luxe grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <Reveal className={cn(i % 2 === 1 && "lg:order-2")}>
              <div className="zoom-media overflow-hidden rounded-lg border border-accent/25">
                <img
                  src={s.img}
                  alt={s.alt}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover lg:aspect-[4/5]"
                />
              </div>
            </Reveal>

            <Reveal delay={100} className={cn(i % 2 === 1 && "lg:order-1")}>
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
            </Reveal>
          </div>
        </section>
      ))}

      <section className="section-y bg-wine-deep">
        <div className="container-luxe text-center">
          <Reveal className="mx-auto max-w-2xl">
            <span className="eyebrow eyebrow-center">Ready when you are</span>
            <h2 className="mt-5 text-3xl leading-tight text-ivory sm:text-4xl md:text-5xl">
              Tell Us About Your Celebration
            </h2>
            <p className="mt-4 text-sm text-ivory/70">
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
