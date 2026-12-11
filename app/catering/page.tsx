import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Ctas from "@/components/Ctas";
import CateringForm from "@/components/CateringForm";
import { business, telHref } from "@/data/business";

export const metadata: Metadata = {
  title: { absolute: "Catering & Bulk Orders in Dahod, Shrinath Farsan" },
  description:
    "Farsan, namkeen & sweets catering for weddings, pujas, birthdays & events in Dahod. Call 094275 33300 to book.",
  alternates: { canonical: "/catering" },
};

const occasions = [
  { icon: "💍", name: "Weddings" },
  { icon: "💐", name: "Engagements" },
  { icon: "🪔", name: "Pujas & Kathas" },
  { icon: "🎂", name: "Birthdays" },
  { icon: "🏢", name: "Office events" },
  { icon: "🎊", name: "Festivals" },
];

// ⚠️ TO CONFIRM: replace these answers with the owner's real policy (minimum order, notice period, delivery area).
const faqs = [
  { q: "Is there a minimum order?", a: "It depends on the items. Call us with your guest count and we will suggest quantities." },
  { q: "How early should I book?", a: "The earlier the better, especially in wedding and festival season. Call us to check availability for your date." },
  { q: "Do you deliver to the venue?", a: "Please call us with your venue and date and we will tell you what we can arrange." },
];

export default function CateringPage() {
  return (
    <>
      <PageHero
        title="Catering & Bulk Orders in Dahod"
        gu="કેટરિંગ અને જથ્થાબંધ ઓર્ડર"
        lead="From a small puja to a big wedding, we prepare farsan, namkeen and sweets in quantity, fresh for your day."
        crumb={{ name: "Catering", path: "/catering" }}
      >
        <Ctas waText="Hello Shrinath Sweets & Farsan, I would like to enquire about catering for my function." callLabel="Call to book" />
      </PageHero>

      <section className="section section--paper">
        <div className="container">
          <div className="section__head reveal">
            <span className="eyebrow">Occasions</span>
            <h2>For every function</h2>
          </div>
          <div className="grid grid--3">
            {occasions.map((o) => (
              <div key={o.name} className="card reveal" style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                <span className="card__icon" style={{ margin: 0 }} aria-hidden="true">{o.icon}</span>
                <h3 style={{ margin: 0 }}>{o.name}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section__head reveal">
            <span className="eyebrow">How it works</span>
            <h2>Three simple steps</h2>
          </div>
          <ol className="steps">
            <li className="card reveal">
              <h3>Call us</h3>
              <p className="muted">
                Ring <a href={telHref}>{business.phoneDisplay}</a> with your date, occasion and number of guests.
              </p>
            </li>
            <li className="card reveal">
              <h3>Pick your menu</h3>
              <p className="muted">Choose from kachori, samosa, bhajiya, namkeen, jalebi and sweets.</p>
            </li>
            <li className="card reveal">
              <h3>We prepare it fresh</h3>
              <p className="muted">Your order is made fresh in our shop in Govindnagar for your day.</p>
            </li>
          </ol>
        </div>
      </section>

      {business.whatsappEnabled && (
        <section className="section section--paper">
          <div className="container" style={{ maxWidth: 820 }}>
            <CateringForm />
          </div>
        </section>
      )}

      <section className="section">
        <div className="container">
          <div className="section__head reveal">
            <span className="eyebrow">Questions</span>
            <h2>Catering FAQ</h2>
          </div>
          <div className="faq">
            {faqs.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
          <div className="band reveal" style={{ marginTop: "3rem" }}>
            <h2>Ready to plan your order?</h2>
            <p>Call or WhatsApp us and we will help you choose the right items and quantities.</p>
            <Ctas waText="Hello Shrinath Sweets & Farsan, I would like to enquire about catering for my function." callLabel="Call to book" />
          </div>
        </div>
      </section>
    </>
  );
}
