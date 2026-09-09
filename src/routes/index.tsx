import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ChevronDown, Instagram, MessageCircle } from "lucide-react";
import {
  Award,
  HeartHandshake,
  Home as HomeIcon,
  MessageSquareHeart,
  Sparkles,
  Wand2,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { GalleryGrid } from "@/components/GalleryGrid";
import { Counter } from "@/components/Counter";
import { TestimonialSlider } from "@/components/TestimonialSlider";
import { PackageCard } from "@/components/PackageCard";
import { PACKAGES } from "@/lib/content";
import { GALLERY } from "@/lib/gallery-data";
import { BRAND, INSTAGRAM_URL, waLink } from "@/lib/site";

import heroBridal from "@/assets/hero-bridal.jpg";
import artistImg from "@/assets/artist-applying.jpg";
import ctaBg from "@/assets/cta-bg.jpg";
import arabic1 from "@/assets/arabic-1.jpg";
import arabic2 from "@/assets/arabic-2.jpg";
import engagement1 from "@/assets/engagement-1.jpg";
import babyshower1 from "@/assets/babyshower-1.jpg";
import haldi1 from "@/assets/haldi-1.jpg";
import birthday1 from "@/assets/birthday-1.jpg";
import festival1 from "@/assets/festival-1.jpg";
import family1 from "@/assets/family-1.jpg";
import group1 from "@/assets/group-1.jpg";
import bridal2 from "@/assets/bridal-2.jpg";
import traditional1 from "@/assets/traditional-1.jpg";
import minimal1 from "@/assets/minimal-1.jpg";
import feet1 from "@/assets/feet-1.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Punam Mehandi Art's | Professional Mehndi Artist in Akola" },
      {
        name: "description",
        content:
          "Bridal, engagement, baby shower, Arabic and festival mehndi by Punam Mehandi Art's in Akola. Book your date on WhatsApp — bridal from ₹4,000.",
      },
      {
        property: "og:title",
        content: "Punam Mehandi Art's | Professional Mehndi Artist in Akola",
      },
      {
        property: "og:description",
        content:
          "Elegant bridal and celebration mehndi designs in Akola, Maharashtra. View the gallery and book your date.",
      },
    ],
  }),
  component: Home,
});

const OCCASIONS = [
  {
    title: "Bridal Mehndi",
    desc: "Intricate designs made for your wedding day.",
    img: heroBridal,
    alt: "Bridal mehndi on a bride's hands",
  },
  {
    title: "Engagement Mehndi",
    desc: "Elegant patterns for your beautiful beginning.",
    img: engagement1,
    alt: "Engagement mehndi with a diamond ring",
  },
  {
    title: "Baby Shower Mehndi",
    desc: "Motherhood-inspired motifs with a personal touch.",
    img: babyshower1,
    alt: "Baby shower mehndi design",
  },
  {
    title: "Haldi & Wedding Functions",
    desc: "Fresh designs for every wedding ritual.",
    img: haldi1,
    alt: "Bride with mehndi at a haldi ceremony",
  },
  {
    title: "Birthday Mehndi",
    desc: "Simple, pretty designs for your celebration.",
    img: birthday1,
    alt: "Delicate birthday mehndi design",
  },
  {
    title: "Teej & Festivals",
    desc: "Festive mehndi for Teej, Karwa Chauth and Diwali.",
    img: festival1,
    alt: "Festival mehndi with diya and marigolds",
  },
  {
    title: "Family Functions",
    desc: "Coordinated designs for the whole family.",
    img: family1,
    alt: "Matching family mehndi designs",
  },
  {
    title: "Group / Event Mehndi",
    desc: "Guest mehndi managed smoothly at your venue.",
    img: group1,
    alt: "Wedding guests showing group mehndi designs",
  },
];

const SERVICES = [
  {
    title: "Bridal Mehndi",
    desc: "Intricate, personalized bridal designs for hands, arms and feet.",
    price: "₹4,000",
    cta: "Get Bridal Quote",
  },
  {
    title: "Arabic Mehndi",
    desc: "Elegant Arabic patterns with bold strokes, floral elements and graceful spacing.",
    price: "₹400",
    cta: "Get Quote",
  },
  {
    title: "Engagement Mehndi",
    desc: "Beautiful and elegant engagement designs created for your special beginning.",
    price: "₹2,000",
    cta: "Get Quote",
  },
  {
    title: "Baby Shower Mehndi",
    desc: "Meaningful motherhood-inspired designs with customized baby motifs.",
    price: "₹2,000",
    cta: "Get Quote",
  },
  {
    title: "Festival Mehndi",
    desc: "Beautiful designs for Teej, Karwa Chauth, Diwali and festive celebrations.",
    price: "On request",
    cta: "Get Quote",
  },
  {
    title: "Family & Event Mehndi",
    desc: "Elegant mehndi services for wedding guests, family functions and group celebrations.",
    price: "Custom quote",
    cta: "Get Quote",
  },
];

const WHY = [
  {
    icon: Wand2,
    title: "Personalized Designs",
    desc: "Every design can be customized according to your occasion and preferences.",
  },
  {
    icon: Sparkles,
    title: "Fine Detailing",
    desc: "Clean lines, graceful patterns and careful finishing.",
  },
  {
    icon: HeartHandshake,
    title: "Natural Mehndi Experience",
    desc: "Traditional mehndi application with focus on comfort and beautiful results.",
  },
  {
    icon: Award,
    title: "Designs for Every Occasion",
    desc: "From weddings and engagements to family celebrations.",
  },
  {
    icon: HomeIcon,
    title: "On-Location Service",
    desc: "Availability for selected home, venue and event bookings.",
  },
  {
    icon: MessageSquareHeart,
    title: "Personal Consultation",
    desc: "Discuss your design preferences before your special day.",
  },
];

const STEPS = [
  { n: "01", title: "Share Your Occasion", desc: "Tell us your date, event type and location." },
  { n: "02", title: "Choose Your Style", desc: "Share your preferred style or reference images." },
  {
    n: "03",
    title: "Get Your Quote",
    desc: "Receive pricing based on design, coverage and occasion.",
  },
  { n: "04", title: "Confirm Your Date", desc: "Reserve your slot." },
  { n: "05", title: "Celebrate Beautifully", desc: "Enjoy your customized mehndi experience." },
];

const INSTA = [
  { src: bridal2, alt: "Bridal mehndi with bride motif" },
  { src: arabic1, alt: "Arabic mehndi floral design" },
  { src: traditional1, alt: "Traditional paisley mehndi" },
  { src: minimal1, alt: "Minimal fine-line mehndi" },
  { src: feet1, alt: "Bridal feet mehndi" },
  { src: arabic2, alt: "Indo-Arabic mandala mehndi" },
];

function Home() {
  const featured = GALLERY.slice(0, 10);

  return (
    <>
      {/* SECTION 1 — HERO */}
      <section className="relative isolate flex min-h-[100svh] items-center overflow-hidden">
        <div className="absolute inset-0 -z-20 overflow-hidden">
          <img
            src={heroBridal}
            alt="Bride's hands with intricate bridal mehndi on burgundy silk"
            width={1920}
            height={1280}
            className="hero-kenburns size-full object-cover"
          />
        </div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-wine-deep/90 via-wine/75 to-wine-deep/95" />

        <div className="container-luxe py-28 md:py-32">
          <Reveal className="max-w-3xl">
            <span className="eyebrow">{BRAND}</span>
            <h1 className="mt-6 text-4xl leading-[1.05] text-ivory sm:text-5xl md:text-6xl lg:text-7xl">
              Beautiful Mehndi for Your Most Beautiful Moments
            </h1>
            <p className="mt-4 font-display text-xl italic text-accent md:text-2xl">
              Where Tradition Meets Elegance
            </p>
            <p className="mt-6 max-w-xl text-sm leading-relaxed text-ivory/75 md:text-base">
              From timeless bridal mehndi to elegant designs for engagements, baby showers,
              festivals and special celebrations, every design is created with detail, creativity
              and a personal touch.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button asChild variant="onDark" size="luxeLg">
                <Link to="/contact">Book Your Date</Link>
              </Button>
              <Button asChild variant="outlineGold" size="luxeLg">
                <Link to="/gallery">Explore My Work</Link>
              </Button>
            </div>
            <p className="mt-10 text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-ivory/55 md:text-xs">
              Bridal • Engagement • Baby Shower • Arabic • Festivals • Special Events
            </p>
          </Reveal>
        </div>

        <div className="scroll-hint absolute inset-x-0 bottom-24 flex justify-center text-ivory/60 md:bottom-8">
          <ChevronDown className="size-6" />
        </div>
      </section>

      {/* SECTION 2 — OCCASIONS */}
      <section className="motif-bg section-y bg-background">
        <div className="container-luxe">
          <SectionHeading
            eyebrow="Occasions"
            title="Mehndi for Every Celebration"
            subtitle="From your wedding day to your most cherished family celebrations, find a design created especially for your moment."
          />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {OCCASIONS.map((o, i) => (
              <Reveal key={o.title} delay={(i % 4) * 100}>
                <Link
                  to="/services"
                  className="card-luxe zoom-media group block h-full overflow-hidden"
                >
                  <div className="aspect-[4/5] overflow-hidden">
                    <img
                      src={o.img}
                      alt={o.alt}
                      loading="lazy"
                      className="size-full object-cover"
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="font-display text-xl text-primary">{o.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{o.desc}</p>
                    <span className="mt-4 inline-flex items-center gap-2 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-accent">
                      Explore
                      <ArrowRight className="size-3.5 transition-transform duration-500 group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3 — ABOUT PREVIEW */}
      <section className="section-y bg-ivory">
        <div className="container-luxe grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal className="relative">
            <div className="zoom-media overflow-hidden rounded-lg border border-accent/25">
              <img
                src={artistImg}
                alt="Mehndi artist applying a henna design with a cone"
                loading="lazy"
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
            <div className="pointer-events-none absolute -bottom-5 -right-3 hidden rounded-md border border-accent/40 bg-cream px-6 py-4 shadow-[var(--shadow-lift)] sm:block">
              <p className="font-display text-2xl text-primary">Akola, Maharashtra</p>
              <p className="text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-accent">
                On-location bookings available
              </p>
            </div>
          </Reveal>

          <div>
            <SectionHeading
              align="left"
              eyebrow="Meet the Artist"
              title="Creating Beautiful Memories, One Design at a Time"
              subtitle="Punam Mehandi Art's brings creativity, patience and traditional artistry together to create beautiful mehndi designs for weddings, engagements, baby showers, festivals and celebrations."
            />
            <div className="mt-10 grid grid-cols-3 gap-3 sm:gap-4">
              <Counter value={500} label="Happy Clients" />
              <Counter value={150} label="Bridal Designs" />
              <Counter value={200} label="Special Events" />
            </div>
            <Reveal delay={120} className="mt-9">
              <Button asChild variant="luxe" size="luxeLg">
                <Link to="/about">Discover My Story</Link>
              </Button>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SECTION 4 — SIGNATURE SERVICES */}
      <section className="section-y bg-background">
        <div className="container-luxe">
          <SectionHeading
            eyebrow="Services"
            title="Signature Mehndi Services"
            subtitle="Elegant designs thoughtfully created for every occasion."
          />
          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s, i) => (
              <Reveal key={s.title} delay={(i % 3) * 110}>
                <article className="card-luxe flex h-full flex-col p-7">
                  <h3 className="font-display text-2xl text-primary">{s.title}</h3>
                  <div className="gold-rule my-4 w-14" />
                  <p className="flex-1 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
                  <p className="mt-6 text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
                    Starting price
                  </p>
                  <p className="font-display text-3xl text-primary">{s.price}</p>
                  <Button asChild variant="outlineLuxe" size="luxe" className="mt-6 w-full">
                    <Link to="/contact">{s.cta}</Link>
                  </Button>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5 — FEATURED GALLERY */}
      <section className="motif-bg section-y bg-ivory">
        <div className="container-luxe">
          <SectionHeading
            eyebrow="Portfolio"
            title="A Glimpse of My Art"
            subtitle="Every hand becomes a canvas. Explore some of our signature designs."
          />
          <div className="mt-12">
            <GalleryGrid items={featured} />
          </div>
          <Reveal className="mt-12 text-center">
            <Button asChild variant="luxe" size="luxeLg">
              <Link to="/gallery">View Full Gallery</Link>
            </Button>
          </Reveal>
        </div>
      </section>

      {/* SECTION 6 — WHY CHOOSE US */}
      <section className="section-y bg-cream">
        <div className="container-luxe">
          <SectionHeading eyebrow="Why Us" title={`Why Choose ${BRAND}`} />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {WHY.map((w, i) => (
              <Reveal key={w.title} delay={(i % 3) * 110}>
                <div className="card-luxe h-full p-7">
                  <span className="inline-flex size-12 items-center justify-center rounded-md border border-accent/40 text-accent">
                    <w.icon className="size-5" />
                  </span>
                  <h3 className="mt-5 font-display text-xl text-primary">{w.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{w.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7 — BOOKING PROCESS */}
      <section className="section-y bg-wine-deep">
        <div className="container-luxe">
          <SectionHeading
            tone="light"
            eyebrow="The Process"
            title="Your Mehndi Journey"
            subtitle="A simple, personal path from your first message to your celebration."
          />
          <div className="relative mt-16">
            <div className="absolute left-[1.45rem] top-2 bottom-2 w-px bg-gradient-to-b from-transparent via-accent/45 to-transparent md:left-0 md:right-0 md:top-[1.45rem] md:bottom-auto md:h-px md:w-auto md:bg-gradient-to-r" />
            <ol className="grid gap-9 md:grid-cols-5 md:gap-5">
              {STEPS.map((s, i) => (
                <Reveal key={s.n} delay={i * 120} as="li" className="relative flex gap-5 md:block">
                  <span className="relative z-10 inline-flex size-12 shrink-0 items-center justify-center rounded-full border border-accent/50 bg-wine-deep font-display text-lg text-accent">
                    {s.n}
                  </span>
                  <div className="md:mt-6">
                    <h3 className="font-display text-xl text-ivory">{s.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ivory/60">{s.desc}</p>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* SECTION 8 — PACKAGES PREVIEW */}
      <section className="section-y bg-background">
        <div className="container-luxe">
          <SectionHeading
            eyebrow="Packages"
            title="Packages for Every Celebration"
            subtitle="Starting prices for the most requested mehndi styles."
          />
          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[PACKAGES[0], PACKAGES[1], PACKAGES[2], PACKAGES[3]].map((p, i) => (
              <Reveal key={p.name} delay={(i % 4) * 100} className="h-full">
                <PackageCard pkg={p} />
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-10 text-center">
            <p className="mx-auto max-w-2xl text-xs italic text-muted-foreground">
              Final pricing may vary depending on design complexity, coverage, location and
              customization.
            </p>
            <Button asChild variant="outlineLuxe" size="luxeLg" className="mt-7">
              <Link to="/packages">View All Packages</Link>
            </Button>
          </Reveal>
        </div>
      </section>

      {/* SECTION 9 — TESTIMONIALS */}
      <section className="motif-bg section-y bg-ivory">
        <div className="container-luxe">
          <SectionHeading eyebrow="Testimonials" title="Words From Happy Clients" />
          <div className="mt-14">
            <TestimonialSlider />
          </div>
          <Reveal className="mt-10 text-center">
            <Button asChild variant="outlineLuxe" size="luxe">
              <Link to="/reviews">Read All Reviews</Link>
            </Button>
          </Reveal>
        </div>
      </section>

      {/* SECTION 10 — INSTAGRAM */}
      <section className="section-y bg-cream">
        <div className="container-luxe">
          <SectionHeading
            eyebrow="@punammehandiarts"
            title="Follow the Art"
            subtitle="See our latest designs, bridal creations and festive mehndi inspiration."
          />
          <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {INSTA.map((img, i) => (
              <Reveal key={img.alt} delay={(i % 6) * 80}>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="zoom-media group relative block overflow-hidden rounded-md border border-accent/20"
                >
                  <img
                    src={img.src}
                    alt={img.alt}
                    loading="lazy"
                    className="aspect-square w-full object-cover"
                  />
                  <span className="absolute inset-0 flex items-center justify-center bg-wine-deep/70 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                    <Instagram className="size-6 text-accent" />
                  </span>
                </a>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-11 text-center">
            <Button asChild variant="luxe" size="luxeLg">
              <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer">
                <Instagram className="size-4" />
                Follow {BRAND}
              </a>
            </Button>
          </Reveal>
        </div>
      </section>

      {/* SECTION 11 — FINAL CTA */}
      <section className="relative isolate overflow-hidden py-24 md:py-32">
        <img
          src={ctaBg}
          alt="Indian bride with full bridal mehndi in warm candle light"
          loading="lazy"
          className="absolute inset-0 -z-20 size-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-wine-deep/88" />
        <div className="container-luxe text-center">
          <Reveal className="mx-auto max-w-2xl">
            <span className="eyebrow eyebrow-center">Book Your Date</span>
            <h2 className="mt-5 text-3xl leading-tight text-ivory sm:text-4xl md:text-5xl">
              Your Special Day Deserves Special Mehndi
            </h2>
            <p className="mt-4 text-sm text-ivory/70 md:text-base">
              Let's create something beautiful for your celebration.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <Button asChild variant="onDark" size="luxeLg">
                <Link to="/contact">Book Your Date</Link>
              </Button>
              <Button asChild variant="whatsapp" size="luxeLg">
                <a href={waLink()} target="_blank" rel="noreferrer">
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
