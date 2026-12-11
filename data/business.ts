// Single source of truth for NAP (name, address, phone). Change things here only.

// Main public address. Change this if the site ever moves to a custom domain.
const PRODUCTION_URL = "https://shrinathfarsan.vercel.app";

function resolveSiteUrl() {
  const fromEnv = process.env.NEXT_PUBLIC_SITE_URL?.replace(/[^\x21-\x7E]/g, "");
  if (fromEnv) {
    try {
      return new URL(fromEnv).origin;
    } catch {
      /* ignore a malformed value and fall through */
    }
  }
  return process.env.VERCEL ? PRODUCTION_URL : "http://localhost:3000";
}

const siteUrl = resolveSiteUrl();

export type Hours = { days: string; label: string; opens: string; closes: string };

export const business = {
  name: "Shrinath Sweets & Farsan",
  nameGu: "શ્રીનાથ સ્વીટ્સ એન્ડ ફરસાણ",
  alternateNames: ["Shrinath Farsan", "Shrinath Sweets and Farshan", "શ્રીનાથ સ્વીટ્સ એન્ડ ફરસાણ"],
  phoneDisplay: "094275 33300",
  phoneE164: "+919427533300",
  phoneSchema: "+91-94275-33300",
  // ⚠️ TO CONFIRM: is 094275 33300 on WhatsApp? Set to false to hide every WhatsApp button.
  whatsappEnabled: true,
  whatsapp: "919427533300",
  address: {
    street: "Near Railway Crossing, Govindnagar",
    city: "Dahod",
    postalCode: "389151",
    region: "Gujarat",
    country: "IN",
  },
  // ⚠️ TO CONFIRM: fill after confirming, e.g. [{ days: "Mo-Su", label: "Every day", opens: "07:00", closes: "21:00" }]
  hours: null as Hours[] | null,
  // ⚠️ TO CONFIRM: exact map pin, e.g. { lat: 22.83, lng: 74.25 }
  geo: null as { lat: number; lng: number } | null,
  facebook: "https://www.facebook.com/Shrinathsweetandfarsan/",
  justdial:
    "https://www.justdial.com/Dahod/Shrinath-Farsan-Near-Railway-Crossing-Govindnagar/9999P2673-2673-130914132535-S3Y4_BZDET",
  directionsUrl:
    "https://www.google.com/maps/search/?api=1&query=Shrinath+Farsan+Near+Railway+Crossing+Govindnagar+Dahod",
  mapEmbedUrl:
    "https://www.google.com/maps?q=Shrinath+Farsan+Near+Railway+Crossing+Govindnagar+Dahod+389151&output=embed",
  siteUrl,
};

export const telHref = `tel:${business.phoneE164}`;
export const waHref = (text?: string) =>
  `https://wa.me/${business.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
export const fullAddress = `${business.address.street}, ${business.address.city} – ${business.address.postalCode}, ${business.address.region}`;

export const nav = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/catering", label: "Catering" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];
