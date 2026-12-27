import { useState, useEffect } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Instagram,
  MessageCircle,
} from "lucide-react";
import {
  Award,
  HeartHandshake,
  Home as HomeIcon,
  MessageSquareHeart,
  Sparkles,
  Wand2,
} from "lucide-react";
import { cn } from "@/lib/utils";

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

import m1 from "@/assets/m1.png";
import m2 from "@/assets/m2.png";
import m3 from "@/assets/m3.png";
import m4 from "@/assets/m4.png";
import m5 from "@/assets/m5.png";
import m6 from "@/assets/m6.png";
import m7 from "@/assets/m7.png";
import heroEditorialEmerald from "@/assets/hero-editorial-emerald.jpg";
import heroEditorialBrideTeal from "@/assets/hero-editorial-bride-teal.jpg";
import heroEditorialSage from "@/assets/hero-editorial-sage.jpg";
import ctaEditorialEmerald from "@/assets/cta-editorial-emerald.jpg";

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
    img: m1,
    alt: "Royal bridal mehndi on a bride's hands by Punam Mehandi Art's",
  },
  {
    title: "Engagement Mehndi",
    desc: "Elegant patterns for your beautiful beginning.",
    img: m3,
    alt: "Engagement mehndi design by Punam Mehandi Art's",
  },
  {
    title: "Baby Shower Mehndi",
    desc: "Motherhood-inspired motifs with a personal touch.",
    img: m5,
    alt: "Baby shower mehndi design by Punam Mehandi Art's",
  },
  {
    title: "Haldi & Wedding Functions",
    desc: "Fresh designs for every wedding ritual.",
    img: m2,
    alt: "Haldi and wedding celebration mehndi by Punam Mehandi Art's",
  },
  {
    title: "Birthday Mehndi",
    desc: "Simple, pretty designs for your celebration.",
    img: m6,
    alt: "Delicate celebration mehndi design by Punam Mehandi Art's",
  },
  {
    title: "Teej & Festivals",
    desc: "Festive mehndi for Teej, Karwa Chauth and Diwali.",
    img: m7,
    alt: "Festival mehndi design by Punam Mehandi Art's",
  },
  {
    title: "Family Functions",
    desc: "Coordinated designs for the whole family.",
    img: m4,
    alt: "Family function mehndi designs by Punam Mehandi Art's",
  },
  {
    title: "Group / Event Mehndi",
    desc: "Guest mehndi managed smoothly at your venue.",
    img: m1,
    alt: "Wedding and event group mehndi by Punam Mehandi Art's",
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
  { src: m1, alt: "Royal bridal mehndi by Punam Mehandi Art's" },
  { src: m2, alt: "Intricate bridal forearms mehndi design" },
  { src: m3, alt: "Engagement ceremony mehndi design" },
  { src: m4, alt: "Traditional Indian mehndi patterns" },
  { src: m5, alt: "Baby shower and festive celebration mehndi" },
  { src: m6, alt: "Modern Arabic and floral mehndi design" },
];

const HERO_SLIDES = [
  {
    src: heroEditorialEmerald,
    alt: "Intricate bridal mehndi artistry on emerald silk by Punam Mehandi Art's",
    label: "Emerald Bridal",
    pos: "md:object-right",
    mobilePos: "object-[72%_center]",
  },
  {
    src: heroEditorialBrideTeal,
    alt: "Graceful Indian bride in peacock teal silk showcasing intricate bridal mehndi",
    label: "Peacock Teal Bride",
    pos: "md:object-right",
    mobilePos: "object-[72%_20%]",
  },
  {
    src: heroEditorialSage,
    alt: "Delicate bridal henna hands with white jasmine on muted sage organza",
    label: "Sage Editorial",
    pos: "md:object-right",
    mobilePos: "object-[72%_center]",
  },
];

function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [touchStart, setTouchStart] = useState<number | null>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches[0]) {
      setTouchStart(e.touches[0].clientX);
    }
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStart === null || !e.changedTouches[0]) return;
    const touchEnd = e.changedTouches[0].clientX;
    const diff = touchStart - touchEnd;
    if (diff > 45) {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    } else if (diff < -45) {
      setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
    }
    setTouchStart(null);
  };

  const featured = GALLERY.slice(0, 8);

  return (
    <>
      {/* SECTION 1 — HERO */}
      <section
        className="relative isolate flex min-h-screen min-h-[100svh] items-center overflow-hidden bg-neutral-950"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {/* Full-bleed editorial background slider */}
        <div className="absolute inset-0 -z-20 overflow-hidden bg-neutral-950">
          {HERO_SLIDES.map((slide, index) => {
            const isActive = index === currentSlide;
            return (
              <div
                key={slide.src}
                className={cn(
                  "absolute inset-0 transition-opacity duration-[1200ms] ease-in-out",
                  isActive ? "z-10 opacity-100" : "pointer-events-none z-0 opacity-0",
                )}
              >
                <img
                  src={slide.src}
                  alt={slide.alt}
                  width={1920}
                  height={1080}
                  className={cn(
                    "size-full object-cover transition-transform duration-[7000ms] ease-out",
                    slide.mobilePos,
                    slide.pos,
                    isActive ? "scale-105" : "scale-100",
                  )}
                />
              </div>
            );
          })}
        </div>

        {/* Neutral refined scrim — preserves emerald/teal/sage tones while ensuring crisp legibility */}
        <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-neutral-950/75 via-neutral-950/35 to-transparent max-md:bg-gradient-to-b max-md:from-neutral-950/65 max-md:via-neutral-950/45 max-md:to-neutral-950/80" />
        <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-t from-neutral-950/60 via-transparent to-neutral-950/30" />

        {/* Minimal, high-fashion editorial content */}
        <div className="container-luxe relative z-10 py-28 sm:py-32">
          <Reveal className="max-w-xl">
            <span className="eyebrow text-[0.65rem] tracking-[0.3em] text-ivory/80">
              {BRAND}
            </span>

            <h1 className="mt-6 font-display text-5xl font-light leading-[1.06] tracking-tight text-ivory sm:text-6xl lg:text-[4.6rem]">
              <span className="block">Timeless Mehndi,</span>
              <span className="mt-1 block italic text-[#EFE5D5]">
                Artfully Crafted.
              </span>
            </h1>

            <p className="mt-6 max-w-md text-sm font-light leading-relaxed tracking-wide text-ivory/80 sm:text-base">
              Bespoke bridal &amp; celebration henna artistry in Akola.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Button
                asChild
                variant="ghost"
                size="luxeLg"
                className="w-full rounded-sm bg-ivory px-9 text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-neutral-950 shadow-none transition-all duration-300 hover:bg-[#EFE5D5] hover:text-neutral-950 hover:-translate-y-0.5 sm:w-auto"
              >
                <Link to="/contact">Book Your Date</Link>
              </Button>
              <Button
                asChild
                variant="ghost"
                size="luxeLg"
                className="w-full rounded-sm border border-ivory/40 bg-white/5 px-9 text-[0.72rem] font-medium uppercase tracking-[0.18em] text-ivory backdrop-blur-sm transition-all duration-300 hover:border-ivory hover:bg-white/15 hover:text-ivory hover:-translate-y-0.5 sm:w-auto"
              >
                <Link to="/gallery">View Gallery</Link>
              </Button>
            </div>
          </Reveal>
        </div>

        {/* Minimal bottom bar: subtle slide counter + slim progress + arrows */}
        <div className="absolute inset-x-0 bottom-8 z-20 sm:bottom-10">
          <div className="container-luxe flex items-center justify-between">
            <div className="flex items-center gap-4">
              <span className="font-sans text-[0.68rem] font-medium tracking-[0.22em] text-ivory/75">
                {String(currentSlide + 1).padStart(2, "0")}
                <span className="mx-1.5 text-ivory/35">/</span>
                {String(HERO_SLIDES.length).padStart(2, "0")}
              </span>
              <div className="flex items-center gap-2">
                {HERO_SLIDES.map((slide, idx) => (
                  <button
                    key={slide.src}
                    type="button"
                    onClick={() => setCurrentSlide(idx)}
                    aria-label={`Go to slide ${idx + 1}: ${slide.label}`}
                    className={cn(
                      "h-px cursor-pointer transition-all duration-500",
                      idx === currentSlide
                        ? "w-10 bg-ivory"
                        : "w-5 bg-ivory/35 hover:bg-ivory/70",
                    )}
                  />
                ))}
              </div>
            </div>

            <div className="hidden items-center gap-2.5 sm:flex">
              <button
                type="button"
                onClick={() =>
                  setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
                }
                aria-label="Previous slide"
                className="inline-flex size-10 cursor-pointer items-center justify-center rounded-full border border-ivory/25 bg-neutral-950/25 text-ivory/85 backdrop-blur-sm transition-all duration-300 hover:border-ivory/70 hover:bg-neutral-950/50 hover:text-ivory"
              >
                <ChevronLeft className="size-4 stroke-[1.5]" />
              </button>
              <button
                type="button"
                onClick={() => setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length)}
                aria-label="Next slide"
                className="inline-flex size-10 cursor-pointer items-center justify-center rounded-full border border-ivory/25 bg-neutral-950/25 text-ivory/85 backdrop-blur-sm transition-all duration-300 hover:border-ivory/70 hover:bg-neutral-950/50 hover:text-ivory"
              >
                <ChevronRight className="size-4 stroke-[1.5]" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2 — OCCASIONS */}
      <section className="motif-bg py-10 sm:py-14 md:py-16 bg-background overflow-hidden">
        <div className="container-luxe">
          <SectionHeading
            eyebrow="Occasions"
            title="Mehndi for Every Celebration"
            subtitle="From your wedding day to your most cherished family celebrations, find a design created especially for your moment."
          />
        </div>

        {/* Full-width continuous auto-slider */}
        <Reveal delay={100} className="w-full">
          <div
            className="marquee-track-wrapper mt-8 sm:mt-10 w-full overflow-hidden py-3 select-none"
            aria-label="Mehndi celebrations auto-slider"
          >
            <div className="flex w-max animate-marquee-smooth">
              {[0, 1, 2, 3].map((trackIdx) => (
                <div
                  key={trackIdx}
                  className="flex shrink-0 items-center gap-4 sm:gap-5 pr-4 sm:pr-5"
                  aria-hidden={trackIdx > 0}
                >
                  {OCCASIONS.map((o) => (
                    <div
                      key={`${trackIdx}-${o.title}`}
                      className="w-[210px] sm:w-[230px] md:w-[250px] lg:w-[260px] shrink-0"
                    >
                      <Link
                        to="/services"
                        className="card-luxe zoom-media group/card flex h-[335px] sm:h-[355px] md:h-[370px] flex-col overflow-hidden rounded-xl border border-accent/25 bg-card transition-all duration-500 hover:border-accent hover:shadow-[var(--shadow-lift)]"
                      >
                        <div className="h-[185px] sm:h-[205px] md:h-[215px] w-full overflow-hidden shrink-0 bg-cream/50">
                          <img
                            src={o.img}
                            alt={o.alt}
                            loading="lazy"
                            className="size-full object-cover object-center transition-transform duration-700 group-hover/card:scale-105"
                          />
                        </div>
                        <div className="flex flex-1 flex-col justify-between p-3.5 sm:p-4">
                          <div>
                            <h3 className="font-display text-base sm:text-lg text-primary font-medium line-clamp-1">
                              {o.title}
                            </h3>
                            <p className="mt-1 text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                              {o.desc}
                            </p>
                          </div>
                          <span className="mt-2.5 inline-flex items-center gap-1.5 text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-accent">
                            Explore
                            <ArrowRight className="size-3 transition-transform duration-500 group-hover/card:translate-x-1" />
                          </span>
                        </div>
                      </Link>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* SECTION 3 — ABOUT PREVIEW */}
      <section className="section-y bg-ivory">
        <div className="container-luxe grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal className="relative">
            <div className="zoom-media overflow-hidden rounded-lg border border-accent/25">
              <img
                src={m3}
                alt="Bridal mehndi artist work by Punam Mehandi Art's"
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
              <Counter value={100} label="Happy Clients" />
              <Counter value={15} label="Bridal Bookings" />
              <Counter value={80} label="Events Covered" />
            </div>
            <Reveal delay={120} className="mt-9">
              <Button asChild variant="luxe" size="luxeLg">
                <Link to="/about">Discover My Story</Link>
              </Button>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SECTION 4 — FULL WIDTH CELEBRATION VIDEO */}
      <section className="relative w-full overflow-hidden bg-black">
        <video
          src="/mehndi-celebration-highlights.mp4"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          className="w-full h-[60vh] sm:h-[75vh] md:h-[88vh] lg:h-[92vh] min-h-[460px] sm:min-h-[540px] md:min-h-[640px] lg:min-h-[720px] object-cover block mx-auto"
          poster={ctaEditorialEmerald}
        >
          Your browser does not support the video tag.
        </video>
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
            {PACKAGES.slice(0, 4).map((p, i) => (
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
      <section className="relative isolate overflow-hidden py-24 md:py-32 mb-10 sm:mb-16 md:mb-20">
        {/* Animated Background Image with High Opacity & Vibrance */}
        <div className="absolute inset-0 -z-20 overflow-hidden bg-black">
          <img
            src={ctaEditorialEmerald}
            alt="Punam Mehandi Art's candlelit emerald celebration mehndi"
            loading="lazy"
            className="hero-kenburns size-full object-cover object-[75%_center] md:object-center"
          />
        </div>
        {/* Neutral cinematic gradient so emerald & candlelight tones remain natural */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-neutral-950/75 via-neutral-950/45 to-neutral-950/80" />
        <div className="container-luxe text-center">
          <Reveal className="mx-auto max-w-2xl">
            <span className="eyebrow eyebrow-center text-[#E8BE78]">Book Your Date</span>
            <h2 className="mt-5 text-3xl leading-tight text-ivory drop-shadow-[0_4px_18px_rgba(0,0,0,0.85)] sm:text-4xl md:text-5xl [font-family:'Playfair_Display',var(--font-display),serif]">
              Your Special Day Deserves Special Mehndi
            </h2>
            <p className="mt-4 text-sm text-ivory/85 drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)] md:text-base">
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
