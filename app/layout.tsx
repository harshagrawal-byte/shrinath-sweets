import type { Metadata, Viewport } from "next";
// Fonts are self-hosted from npm (@fontsource) so builds never depend on downloading from Google Fonts.
// Each file only declares @font-face rules; browsers download just the scripts (Latin/Gujarati) a page uses.
import "@fontsource/fraunces/500.css";
import "@fontsource/fraunces/700.css";
import "@fontsource/fraunces/900.css";
import "@fontsource/hind-vadodara/400.css";
import "@fontsource/hind-vadodara/500.css";
import "@fontsource/hind-vadodara/600.css";
import "@fontsource/hind-vadodara/700.css";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileBar from "@/components/MobileBar";
import Reveal from "@/components/Reveal";
import JsonLd from "@/components/JsonLd";
import { business } from "@/data/business";

export const metadata: Metadata = {
  metadataBase: new URL(business.siteUrl),
  title: {
    default: "Shrinath Sweets & Farsan, Dahod: Fresh Farsan & Sweets",
    template: "%s | Shrinath Sweets & Farsan",
  },
  description:
    "Fresh kachori, samosa, bhajiya, jalebi, namkeen & sweets near Railway Crossing, Govindnagar, Dahod. Catering available. Call 094275 33300.",
  applicationName: business.name,
  formatDetection: { telephone: true },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: business.name,
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#7A1F2B",
};

function businessSchema() {
  const url = business.siteUrl;
  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": ["FoodEstablishment", "LocalBusiness"],
    "@id": `${url}/#business`,
    name: business.name,
    alternateName: business.alternateNames,
    description:
      "Farsan, namkeen and sweet shop in Govindnagar, Dahod, serving fresh kachori, samosa, bhajiya, jalebi, sev, chiwda and mithai, with catering for events.",
    url,
    telephone: business.phoneSchema,
    image: `${url}/images/logo-shrinath-english.jpg`,
    logo: `${url}/images/logo-shrinath-english.jpg`,
    servesCuisine: ["Gujarati", "Indian Sweets", "Farsan", "Namkeen"],
    address: {
      "@type": "PostalAddress",
      streetAddress: business.address.street,
      addressLocality: business.address.city,
      postalCode: business.address.postalCode,
      addressRegion: business.address.region,
      addressCountry: business.address.country,
    },
    areaServed: "Dahod",
    sameAs: [business.facebook, business.justdial],
  };
  if (business.geo) {
    schema.geo = { "@type": "GeoCoordinates", latitude: business.geo.lat, longitude: business.geo.lng };
  }
  if (business.hours) {
    schema.openingHours = business.hours.map((h) => `${h.days} ${h.opens}-${h.closes}`);
  }
  return schema;
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <MobileBar />
        <Reveal />
        <JsonLd data={businessSchema()} />
      </body>
    </html>
  );
}
