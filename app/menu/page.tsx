import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import MenuGrid from "@/components/MenuGrid";
import Ctas from "@/components/Ctas";
import JsonLd from "@/components/JsonLd";
import { business, telHref } from "@/data/business";
import { categories, menu } from "@/data/menu";

export const metadata: Metadata = {
  title: { absolute: "Menu: Farsan, Namkeen & Sweets, Shrinath Dahod" },
  description:
    "Kachori, samosa, bhajiya, sev, chiwda, chips, jalebi and mithai, made fresh daily at Shrinath Sweets & Farsan, Dahod.",
  alternates: { canonical: "/menu" },
};

export default function MenuPage() {
  const menuSchema = {
    "@context": "https://schema.org",
    "@type": "Menu",
    name: `${business.name} Menu`,
    inLanguage: "en",
    hasMenuSection: categories.map((c) => ({
      "@type": "MenuSection",
      name: c,
      hasMenuItem: menu
        .filter((m) => m.category === c)
        .map((m) => ({ "@type": "MenuItem", name: m.name, alternateName: m.gu, description: m.description })),
    })),
  };

  return (
    <>
      <PageHero
        title="Our Menu: Farsan, Namkeen & Sweets"
        gu="અમારું મેનુ: ફરસાણ, નમકીન અને મીઠાઈ"
        lead="Everything is made in our shop in Govindnagar, Dahod. Pick a category to browse."
        crumb={{ name: "Menu", path: "/menu" }}
      />
      <section className="section" style={{ paddingTop: "1rem" }}>
        <div className="container">
          <MenuGrid />
          <p className="note">
            Availability changes through the day. Call <a href={telHref}>{business.phoneDisplay}</a> for today&apos;s
            items and prices.
          </p>
          <Ctas />
        </div>
      </section>
      <JsonLd data={menuSchema} />
    </>
  );
}
