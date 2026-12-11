import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Visit from "@/components/Visit";
import { business } from "@/data/business";
import { FacebookIcon } from "@/components/Icons";

export const metadata: Metadata = {
  title: { absolute: "Contact & Directions: Shrinath Sweets & Farsan, Dahod" },
  description:
    "Near Railway Crossing, Govindnagar, Dahod 389151. Call 094275 33300 or get directions on Google Maps.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Visit Shrinath Sweets & Farsan, Govindnagar, Dahod"
        gu="મુલાકાત લો: રેલ્વે ક્રોસિંગ પાસે, ગોવિંદનગર, દાહોદ"
        lead="Drop in for hot farsan, or call ahead for orders and catering."
        crumb={{ name: "Contact", path: "/contact" }}
      />
      <section className="section" style={{ paddingTop: "1rem" }}>
        <div className="container">
          <Visit />
          <div className="card" style={{ marginTop: "2.5rem" }}>
            <h2 style={{ fontSize: "1.5rem" }}>Follow us</h2>
            <p className="muted">See what&apos;s fresh today and our festival posts.</p>
            <div className="ctas" style={{ marginTop: "0.5rem" }}>
              <a className="btn btn--ghost" href={business.facebook} target="_blank" rel="noopener">
                <FacebookIcon /> Facebook
              </a>
              <a className="btn btn--ghost" href={business.justdial} target="_blank" rel="noopener">
                Justdial
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
