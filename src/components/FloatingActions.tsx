import { Link } from "@tanstack/react-router";
import { CalendarHeart, MessageCircle, Phone } from "lucide-react";
import { PHONE_TEL, WHATSAPP_URL } from "@/lib/site";

export function FloatingActions() {
  return (
    <>
      {/* Floating WhatsApp — lifted above the mobile bar on small screens */}
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed right-4 bottom-[5.75rem] z-40 inline-flex size-13 items-center justify-center rounded-full bg-[oklch(0.62_0.17_150)] text-ivory shadow-[var(--shadow-lift)] transition-transform duration-500 [transition-timing-function:var(--ease-luxe)] hover:scale-105 md:bottom-6 md:size-14"
      >
        <MessageCircle className="size-6" />
      </a>

      {/* Mobile bottom booking bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-accent/25 bg-cream/95 backdrop-blur-xl md:hidden">
        <a
          href={PHONE_TEL}
          className="flex flex-col items-center gap-1 py-2.5 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-primary"
        >
          <Phone className="size-4" />
          Call
        </a>
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noreferrer"
          className="flex flex-col items-center gap-1 border-x border-accent/20 py-2.5 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-primary"
        >
          <MessageCircle className="size-4" />
          WhatsApp
        </a>
        <Link
          to="/contact"
          className="flex flex-col items-center gap-1 bg-primary py-2.5 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-primary-foreground"
        >
          <CalendarHeart className="size-4" />
          Book Now
        </Link>
      </div>
    </>
  );
}
