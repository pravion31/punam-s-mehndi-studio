import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, MapPin, MessageCircle, Phone } from "lucide-react";
import {
  ADDRESS,
  BRAND,
  FACEBOOK_URL,
  INSTAGRAM_URL,
  NAV_LINKS,
  PHONE_DISPLAY,
  PHONE_TEL,
  WHATSAPP_URL,
} from "@/lib/site";

const SERVICES = [
  "Bridal Mehndi",
  "Arabic Mehndi",
  "Engagement Mehndi",
  "Baby Shower Mehndi",
  "Festival Mehndi",
  "Event Mehndi",
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-accent/25 bg-wine-deep text-ivory/80">
      <div className="container-luxe grid gap-10 py-14 md:grid-cols-2 md:py-20 lg:grid-cols-4 lg:gap-8">
        <div className="lg:pr-8">
          <p className="font-display text-2xl text-ivory">{BRAND}</p>
          <div className="gold-rule my-4 w-24" />
          <p className="text-sm leading-relaxed text-ivory/65">
            Elegant mehndi designs created with tradition, creativity and a personal touch for
            weddings and beautiful celebrations.
          </p>
          <div className="mt-6 flex gap-3">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="inline-flex size-10 items-center justify-center rounded-md border border-accent/30 text-accent transition-colors hover:bg-accent hover:text-accent-foreground"
            >
              <Instagram className="size-4" />
            </a>
            <a
              href={FACEBOOK_URL}
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="inline-flex size-10 items-center justify-center rounded-md border border-accent/30 text-accent transition-colors hover:bg-accent hover:text-accent-foreground"
            >
              <Facebook className="size-4" />
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp"
              className="inline-flex size-10 items-center justify-center rounded-md border border-accent/30 text-accent transition-colors hover:bg-accent hover:text-accent-foreground"
            >
              <MessageCircle className="size-4" />
            </a>
          </div>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.24em] text-accent">Explore</h3>
          <ul className="mt-5 space-y-2.5 text-sm">
            {NAV_LINKS.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="text-ivory/65 transition-colors hover:text-accent">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.24em] text-accent">Services</h3>
          <ul className="mt-5 space-y-2.5 text-sm">
            {SERVICES.map((s) => (
              <li key={s}>
                <Link to="/services" className="text-ivory/65 transition-colors hover:text-accent">
                  {s}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.24em] text-accent">Contact</h3>
          <ul className="mt-5 space-y-4 text-sm">
            <li className="flex gap-3">
              <Phone className="mt-0.5 size-4 shrink-0 text-accent" />
              <a href={PHONE_TEL} className="text-ivory/65 transition-colors hover:text-accent">
                {PHONE_DISPLAY}
              </a>
            </li>
            <li className="flex gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-accent" />
              <span className="text-ivory/65">{ADDRESS}</span>
            </li>
            <li className="flex gap-3">
              <MessageCircle className="mt-0.5 size-4 shrink-0 text-accent" />
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noreferrer"
                className="text-ivory/65 transition-colors hover:text-accent"
              >
                Chat on WhatsApp
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-ivory/10">
        <div className="container-luxe flex flex-col items-center justify-between gap-2 py-6 pb-20 md:pb-6 text-center text-xs text-ivory/50 sm:flex-row sm:text-left">
          <p>
            © {year} {BRAND}. All Rights Reserved.
          </p>
          <p>Designed for beautiful celebrations.</p>
        </div>
      </div>
    </footer>
  );
}
