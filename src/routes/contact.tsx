import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  Clock,
  Compass,
  Home,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { BRAND, PHONE_DISPLAY, PHONE_TEL, waLink } from "@/lib/site";
import ctaEditorialOlive from "@/assets/cta-editorial-olive.jpg";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Book Your Session & Contact Us | Punam Mehandi Art's" },
      {
        name: "description",
        content:
          "Reserve your wedding or event date with Punam Mehandi Art's in Kanehri Saraf, Akola. Studio appointments and doorstep home visits available.",
      },
      {
        property: "og:title",
        content: "Book Your Session & Contact Us | Punam Mehandi Art's",
      },
      {
        property: "og:description",
        content:
          "Reserve your bridal, Arabic, engagement, or baby shower mehndi session in Akola. Direct WhatsApp booking and quick enquiries.",
      },
    ],
  }),
  component: ContactPage,
});

const PRICE_OVERVIEW = [
  { name: "Bridal Mehndi:", price: "₹4,000" },
  { name: "Arabic Mehndi:", price: "₹400" },
  { name: "Engagement Mehndi:", price: "₹2,000" },
  { name: "Baby Shower Mehndi:", price: "₹2,000" },
];

const PACKAGES_OPTIONS = [
  "Bridal Mehndi (From ₹4,000)",
  "Arabic Mehndi (From ₹400)",
  "Engagement Mehndi (From ₹2,000)",
  "Baby Shower Mehndi (From ₹2,000)",
  "Haldi & Wedding Guest Mehndi",
  "Festival / Special Occasion",
];

const LOCATION_OPTIONS = [
  "Doorstep Home Visit (Akola)",
  "Visit Our Studio (Kanehri Saraf, Akola)",
  "Venue / Outside Akola (By appointment)",
];

const FAQS = [
  {
    id: "item-1",
    question: "How far in advance should I book for Bridal Mehndi?",
    answer:
      "We recommend booking 1 to 3 months in advance, especially during peak wedding seasons (October to May) to ensure your date and preferred timings are reserved.",
  },
  {
    id: "item-2",
    question: "Do you offer home visits / venue services in Akola?",
    answer:
      "Yes, we provide doorstep home visits and on-venue mehndi services across Akola city and surrounding regions for bridal, sangeet, and family events. Prior appointment is required.",
  },
  {
    id: "item-3",
    question: "What are the starting prices for different Mehndi styles?",
    answer:
      "Our bridal mehndi packages start from ₹4,000, Arabic mehndi from ₹400, and engagement / baby shower designs from ₹2,000. Group bookings and customized packages are also available.",
  },
  {
    id: "item-4",
    question: "Are your henna cones 100% natural and safe for sensitive skin?",
    answer:
      "Yes, 100%. We prepare our henna paste using pure, triple-filtered organic Sojat henna powder, eucalyptus oil, and tea tree essential oil with zero chemicals, PPD, or synthetic dyes.",
  },
  {
    id: "item-5",
    question: "How can I ensure a rich dark stain for my wedding day?",
    answer:
      "Leave the henna paste on for at least 6–8 hours (or overnight). Scrape off gently without washing with water for 12 hours, and apply clove steam or mustard/coconut oil for a deep, long-lasting maroon stain.",
  },
];

function ContactPage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [occasion, setOccasion] = useState(PACKAGES_OPTIONS[0]);
  const [date, setDate] = useState("");
  const [locationPreference, setLocationPreference] = useState(LOCATION_OPTIONS[0]);
  const [notes, setNotes] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = [
      `*New Booking Request - ${BRAND}*`,
      `• *Name:* ${name || "Not provided"}`,
      `• *Phone:* ${phone || "Not provided"}`,
      `• *Occasion / Package:* ${occasion}`,
      `• *Event / Booking Date:* ${date || "Flexible / To be confirmed"}`,
      `• *Service Location:* ${locationPreference}`,
      notes ? `• *Special Notes:* ${notes}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    const url = waLink(message);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="min-h-screen bg-[#FAF6F0]">
      {/* 1. Header Banner */}
      <section className="relative isolate overflow-hidden pt-28 pb-16 text-center sm:pt-32 sm:pb-20 md:pt-36 md:pb-24">
        <img
          src={ctaEditorialOlive}
          alt="Punam Mehandi Art's bridal henna hands on olive linen"
          className="absolute inset-0 -z-20 size-full object-cover object-center"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-neutral-950/65 via-neutral-950/55 to-neutral-950/80" />
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="font-display text-3xl font-medium tracking-tight text-ivory sm:text-4xl md:text-5xl">
            Book Your Session &amp; Contact Us
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-ivory/80 sm:text-base">
            Reserve your wedding or event date with Punam Mehandi Art's in Kanehri Saraf, Akola.
          </p>
        </div>
      </section>

      {/* 2. Main Contact & Booking Grid */}
      <section className="py-10 md:py-14 mb-10 sm:mb-14 md:mb-16">
        <div className="mx-auto w-full max-w-7xl px-3 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            {/* Left Card: Info & Prices */}
            <div className="flex flex-col justify-between rounded-2xl border border-amber-200/60 bg-card p-6 shadow-[0_4px_20px_-8px_rgba(74,23,40,0.08)] sm:p-8 lg:col-span-5">
              <div>
                <h2 className="font-display text-2xl font-semibold tracking-tight text-primary md:text-3xl">
                  {BRAND}
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground md:text-sm">
                  Whether you need royal bridal arms or quick festival mehndi, we are here to make
                  your hands look stunning.
                </p>

                {/* Contact Items */}
                <div className="mt-6 space-y-4">
                  {/* Phone / WhatsApp */}
                  <div className="flex items-center gap-3.5">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#FCECEE] text-primary">
                      <Phone className="size-4" />
                    </span>
                    <div>
                      <p className="text-[0.62rem] font-bold uppercase tracking-wider text-muted-foreground">
                        Phone / WhatsApp
                      </p>
                      <a
                        href={PHONE_TEL}
                        className="text-sm font-semibold text-foreground transition-colors hover:text-primary"
                      >
                        +91 {PHONE_DISPLAY}
                      </a>
                    </div>
                  </div>

                  {/* Studio & Booking Address */}
                  <div className="flex items-center gap-3.5">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#FCECEE] text-primary">
                      <MapPin className="size-4" />
                    </span>
                    <div>
                      <p className="text-[0.62rem] font-bold uppercase tracking-wider text-muted-foreground">
                        Studio &amp; Booking Address
                      </p>
                      <p className="text-sm font-semibold text-foreground">
                        Kanehri Saraf, Akola, Maharashtra
                      </p>
                    </div>
                  </div>

                  {/* Studio Hours */}
                  <div className="flex items-center gap-3.5">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#FCECEE] text-primary">
                      <Clock className="size-4" />
                    </span>
                    <div>
                      <p className="text-[0.62rem] font-bold uppercase tracking-wider text-muted-foreground">
                        Studio Hours
                      </p>
                      <p className="text-sm font-semibold text-foreground">
                        Mon – Sun: 9:00 AM – 9:00 PM
                      </p>
                    </div>
                  </div>
                </div>

                {/* Starting Price Overview Box */}
                <div className="mt-7 rounded-xl border border-amber-200/60 bg-[#FFF9F3] p-4 sm:p-5">
                  <h3 className="font-display text-sm font-semibold text-primary sm:text-base">
                    Starting Price Overview
                  </h3>
                  <div className="mt-3 divide-y divide-amber-200/40 text-xs sm:text-sm">
                    {PRICE_OVERVIEW.map((item) => (
                      <div
                        key={item.name}
                        className="flex items-center justify-between py-2 text-foreground/80 first:pt-1 last:pb-1"
                      >
                        <span className="font-medium">{item.name}</span>
                        <span className="font-bold text-foreground">{item.price}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Direct WhatsApp Chat Button */}
              <a
                href={waLink()}
                target="_blank"
                rel="noreferrer"
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-3.5 text-xs font-semibold text-white shadow-sm transition-all duration-300 hover:bg-[#20ba59] hover:shadow-md sm:text-sm"
              >
                <MessageCircle className="size-4" />
                <span>Direct WhatsApp Chat ({PHONE_DISPLAY})</span>
              </a>
            </div>

            {/* Right Card: Reserve Your Booking Form */}
            <div className="rounded-2xl border border-amber-200/60 bg-card p-6 shadow-[0_4px_20px_-8px_rgba(74,23,40,0.08)] sm:p-8 lg:col-span-7">
              <h2 className="font-display text-2xl font-semibold tracking-tight text-primary md:text-3xl">
                Reserve Your Booking
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground md:text-sm">
                Fill in your event details below to submit a direct booking request.
              </p>

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                {/* Row 1: Name & Phone */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold text-foreground/90">
                      Your Name <span className="text-destructive">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Pooja Deshmukh"
                      className="mt-1.5 w-full rounded-lg border border-amber-200/80 bg-[#FFFDFB] px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-foreground/90">
                      WhatsApp / Phone Number <span className="text-destructive">*</span>
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g. 9876543210"
                      className="mt-1.5 w-full rounded-lg border border-amber-200/80 bg-[#FFFDFB] px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>
                </div>

                {/* Row 2: Occasion & Date */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold text-foreground/90">
                      Occasion / Package <span className="text-destructive">*</span>
                    </label>
                    <select
                      value={occasion}
                      onChange={(e) => setOccasion(e.target.value)}
                      className="mt-1.5 w-full rounded-lg border border-amber-200/80 bg-[#FFFDFB] px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                    >
                      {PACKAGES_OPTIONS.map((pkg) => (
                        <option key={pkg} value={pkg}>
                          {pkg}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-foreground/90">
                      Event / Booking Date <span className="text-destructive">*</span>
                    </label>
                    <input
                      type="date"
                      required
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="mt-1.5 w-full rounded-lg border border-amber-200/80 bg-[#FFFDFB] px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>
                </div>

                {/* Row 3: Location preference */}
                <div>
                  <label className="block text-xs font-semibold text-foreground/90">
                    Service Location Preference
                  </label>
                  <select
                    value={locationPreference}
                    onChange={(e) => setLocationPreference(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-amber-200/80 bg-[#FFFDFB] px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  >
                    {LOCATION_OPTIONS.map((loc) => (
                      <option key={loc} value={loc}>
                        {loc}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Row 4: Special Requirements / Design Notes */}
                <div>
                  <label className="block text-xs font-semibold text-foreground/90">
                    Special Requirements / Design Notes
                  </label>
                  <textarea
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Describe specific motifs, number of family members, or venue details..."
                    className="mt-1.5 w-full resize-none rounded-lg border border-amber-200/80 bg-[#FFFDFB] px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  className="mt-4 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-wine-deep px-6 py-3.5 text-sm font-medium text-white shadow-md transition-all duration-300 hover:bg-[#38111e] hover:shadow-lg"
                >
                  <Send className="size-4" />
                  <span>Send Booking Request via WhatsApp</span>
                </button>
              </form>
            </div>
          </div>

          {/* 3. Visit Our Studio or Book Home Service */}
          <div className="mt-12 rounded-3xl border border-amber-200/50 bg-[#FFF9F3] p-6 sm:p-8 md:p-10">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              {/* Left Column */}
              <div className="lg:col-span-7">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-rose-200/80 bg-rose-50 px-3 py-1 text-xs font-semibold text-primary">
                  <MapPin className="size-3.5 text-primary" />
                  Akola Studio &amp; Doorstep Service
                </span>
                <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight text-primary md:text-3xl">
                  Visit Our Studio or Book Home Service
                </h2>

                {/* Studio badge box */}
                <div className="mt-4 rounded-xl border border-amber-200/50 bg-white p-4 shadow-xs">
                  <p className="font-display text-base font-semibold text-primary">
                    Punam Mehandi Art's Studio
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Kanehri Saraf, Akola, Maharashtra
                  </p>
                </div>

                {/* Bullets */}
                <div className="mt-5 space-y-3.5 text-xs sm:text-sm">
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-amber-100/70 text-amber-900">
                      <Home className="size-3.5" />
                    </span>
                    <p className="leading-relaxed">
                      <strong className="font-semibold text-foreground">
                        Doorstep Home Service:
                      </strong>{" "}
                      <span className="text-muted-foreground">
                        Available for Weddings, Sangeet &amp; Godh Bharai across Akola
                      </span>
                    </p>
                  </div>

                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-amber-100/70 text-amber-900">
                      <Clock className="size-3.5" />
                    </span>
                    <p className="leading-relaxed">
                      <strong className="font-semibold text-foreground">Operating Hours:</strong>{" "}
                      <span className="text-muted-foreground">
                        Monday – Sunday: 9:00 AM – 9:00 PM (Prior appointment recommended)
                      </span>
                    </p>
                  </div>

                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-amber-100/70 text-amber-900">
                      <Compass className="size-3.5" />
                    </span>
                    <p className="leading-relaxed">
                      <strong className="font-semibold text-foreground">Central Landmark:</strong>{" "}
                      <span className="text-muted-foreground">
                        Located conveniently in Kanehri Saraf area
                      </span>
                    </p>
                  </div>
                </div>
              </div>

              {/* Right Column: Direction banner card */}
              <div className="flex flex-col items-center justify-center rounded-2xl border border-accent/25 bg-gradient-to-br from-[#38111E] to-[#220710] p-8 text-center text-ivory shadow-xl lg:col-span-5">
                <span className="flex size-14 items-center justify-center rounded-full border border-amber-400/40 bg-wine/40 text-amber-300">
                  <Compass className="size-6" />
                </span>
                <h3 className="mt-4 font-display text-2xl text-ivory">Kanehri Saraf, Akola</h3>
                <p className="mt-2 max-w-xs text-xs leading-relaxed text-ivory/70 sm:text-sm">
                  Serving clients across all major areas of Akola city and surrounding districts.
                </p>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Kanehri+Saraf+Akola+Maharashtra"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#C7A165] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#2C1A17] shadow transition-all duration-300 hover:bg-[#b89154] hover:shadow-md"
                >
                  <Compass className="size-4" />
                  <span>Open Directions in Google Maps</span>
                </a>
              </div>
            </div>
          </div>

          {/* 4. Frequently Asked Questions */}
          <div className="mx-auto mt-16 max-w-5xl">
            <div className="text-center">
              <span className="inline-block rounded-full bg-amber-100 px-3 py-1 text-[0.65rem] font-bold uppercase tracking-widest text-amber-800">
                FAQ
              </span>
              <h2 className="mt-3 font-display text-3xl text-primary sm:text-4xl">
                Frequently Asked Questions
              </h2>
              <p className="mt-2 text-xs text-muted-foreground sm:text-sm">
                Have questions about booking, stain care, or rates? Find your answers below.
              </p>
            </div>

            <div className="mt-8">
              <Accordion type="single" collapsible defaultValue="item-1" className="space-y-3">
                {FAQS.map((faq) => (
                  <AccordionItem
                    key={faq.id}
                    value={faq.id}
                    className="rounded-xl border border-amber-200/50 bg-white px-5 shadow-xs"
                  >
                    <AccordionTrigger className="py-4 text-left font-display text-base font-medium text-foreground hover:no-underline sm:text-lg">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="pb-4 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
