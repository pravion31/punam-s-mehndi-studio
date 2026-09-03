export const BRAND = "Punam Mehandi Art's";
export const PHONE_DISPLAY = "7447655070";
export const PHONE_TEL = "tel:7447655070";
export const ADDRESS = "Kanehri Saraf, Akola, Maharashtra";
export const WORKING_HOURS = "10:00 AM – 8:00 PM";
export const INSTAGRAM_URL = "https://instagram.com/";
export const FACEBOOK_URL = "https://facebook.com/";

const DEFAULT_WA_MESSAGE =
  "Hello Punam Mehandi Art's, I would like to enquire about mehndi booking.";

export function waLink(message: string = DEFAULT_WA_MESSAGE) {
  return `https://wa.me/917447655070?text=${encodeURIComponent(message)}`;
}

export const WHATSAPP_URL = waLink();

export const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/gallery", label: "Gallery" },
  { to: "/packages", label: "Packages" },
  { to: "/reviews", label: "Reviews" },
  { to: "/contact", label: "Contact" },
] as const;
