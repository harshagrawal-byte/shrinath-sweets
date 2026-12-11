import type { Metadata } from "next";
import Link from "next/link";
import Ctas from "@/components/Ctas";
import Thali from "@/components/Thali";
import MenuCard from "@/components/MenuCard";
import Visit from "@/components/Visit";
import { business } from "@/data/business";
import { menu } from "@/data/menu";

export const metadata: Metadata = {
  title: { absolute: "Shrinath Sweets & Farsan, Dahod: Fresh Farsan & Sweets" },
  description:
    "Fresh kachori, samosa, bhajiya, jalebi, namkeen & sweets near Railway Crossing, Govindnagar, Dahod. Catering available. Call 094275 33300.",
  alternates: { canonical: "/" },
};

const highlights = [
  { icon: "🔥", title: "Fresh off the kadai", text: "Kachori, samosa and bhajiya fried fresh and served hot." },
  { icon: "🥜", title: "All kinds of namkeen", text: "Sev, chiwda, wafers and mixtures, loose or packed." },
  { icon: "🍬", title: "Sweets for every day", text: "Syrupy jalebi and traditional mithai for any occasion." },
  { icon: "🎉", title: "Catering", text: "Farsan, namkeen and sweets in quantity for your function." },
];

const preview = ["Kachori", "Samosa", "Bhajiya", "Jalebi", "Sev", "Chiwda"]
  .map((n) => menu.find((m) => m.name === n)!)
  .filter(Boolean);

// ⚠️ TO CONFIRM with the owner which festival specials they actually offer.
const festivals = [
  { icon: "🪔", name: "Diwali", gu: "દિવાળી", text: "Sweets and namkeen for gifting and guests." },
  { icon: "💃", name: "Navratri", gu: "નવરાત્રી", text: "Snacks for garba nights with family and friends." },
  { icon: "🌧️", name: "Monsoon", gu: "ચોમાસું", text: "Hot bhajiya for rainy evenings." },
  { icon: "🪁", name: "Uttarayan", gu: "ઉત્તરાયણ", text: "Namkeen and farsan for a day on the terrace." },
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero__grid">
          <div>
            <span className="eyebrow">Govindnagar · Dahod</span>
            <h1>Fresh Farsan &amp; Sweets in Dahod</h1>
            <p className="gu-sub" lang="gu">{business.nameGu}</p>
            <p className="lead">
              Hot kachori, crisp samosa, bhajiya off the kadai, syrupy jalebi and every kind of namkeen. Made fresh
              near the Railway Crossing, Govindnagar, Dahod.
            </p>
            <Ctas menu />
            <ul className="trust">
              <li><span className="star" aria-hidden="true">★</span> 5.0 on Justdial</li>
              <li>👍 550+ Facebook followers</li>
              <li>🎉 Catering for every occasion</li>
            </ul>
          </div>
          <div className="hero__art">
            <Thali />
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container">
          <div className="section__head section__head--center reveal">
            <span className="eyebrow">Why Shrinath</span>
            <h2>Fresh farsan, sweet moments</h2>
          </div>
          <div className="grid grid--4">
            {highlights.map((h) => (
              <div key={h.title} className="card reveal">
                <div className="card__icon" aria-hidden="true">{h.icon}</div>
                <h3>{h.title}</h3>
                <p className="muted">{h.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section__head reveal">
            <span className="eyebrow">From our counter</span>
            <h2>Kachori, samosa, jalebi &amp; more</h2>
            <p className="muted">A taste of what we make every day in Dahod.</p>
          </div>
          <div className="grid grid--menu">
            {preview.map((item) => (
              <div key={item.name} className="reveal">
                <MenuCard item={item} />
              </div>
            ))}
          </div>
          <div className="ctas">
            <Link className="btn btn--ghost" href="/menu">See the full menu →</Link>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="band reveal">
            <span className="eyebrow">Catering &amp; bulk orders</span>
            <h2>Hosting a function in Dahod?</h2>
            <p>
              From a small puja to a big wedding, we prepare farsan, namkeen and sweets in quantity, fresh for your day.
            </p>
            <ul className="chips-list">
              {["Weddings", "Engagements", "Pujas & Kathas", "Birthdays", "Office events", "Festivals"].map((o) => (
                <li key={o}>{o}</li>
              ))}
            </ul>
            <div className="ctas">
              <Link className="btn btn--primary" href="/catering">Plan your order →</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container">
          <div className="section__head section__head--center reveal">
            <span className="eyebrow">Through the year</span>
            <h2>For every festival</h2>
            <p className="muted">Call us to ask what&apos;s being made for the season.</p>
          </div>
          <div className="grid grid--4">
            {festivals.map((f) => (
              <div key={f.name} className="card reveal">
                <div className="card__icon" aria-hidden="true">{f.icon}</div>
                <h3>{f.name}</h3>
                <p className="menucard__gu" lang="gu">{f.gu}</p>
                <p className="muted">{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container reveal">
          <Visit />
        </div>
      </section>
    </>
  );
}
