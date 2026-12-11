import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Ctas from "@/components/Ctas";
import { business } from "@/data/business";

export const metadata: Metadata = {
  title: { absolute: "About Shrinath Sweets & Farsan, Govindnagar, Dahod" },
  description:
    "A neighbourhood farsan and sweet shop near the Railway Crossing in Govindnagar, Dahod, serving fresh snacks every day.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="About Shrinath Sweets & Farsan"
        gu={business.nameGu}
        lead="A neighbourhood farsan house in Govindnagar, Dahod: fresh frying, the right seasoning, served hot."
        crumb={{ name: "About", path: "/about" }}
      />
      <section className="section" style={{ paddingTop: "1rem" }}>
        <div className="container split">
          <div className="reveal">
            <h2>Made fresh, near the Railway Crossing</h2>
            <p>
              Shrinath Sweets &amp; Farsan is a farsan and sweet shop in Govindnagar, Dahod. We make all types of farsan
              and sweets: kachori, samosa, bhajiya, jalebi and more, along with sev, chiwda, wafers and every kind of
              namkeen.
            </p>
            <p>
              Neighbours drop in for a hot plate of kachori, a packet of namkeen for tea time, or jalebi for a small
              celebration. For bigger days, we take catering and bulk orders for weddings, pujas, birthdays and
              festivals.
            </p>
            <p>
              Come by the shop, or <Link href="/menu">see what we make</Link>.
            </p>
            <Ctas directions callLabel="Call us" />
          </div>
          <div className="grid" style={{ gap: "1rem" }}>
            {[
              { icon: "🔥", t: "Fresh frying", d: "Hot snacks made in the shop and served off the kadai." },
              { icon: "🌶️", t: "The right seasoning", d: "Familiar Gujarati flavours, just the way Dahod likes them." },
              { icon: "🤝", t: "Your neighbourhood shop", d: "Right by the Railway Crossing in Govindnagar." },
            ].map((v) => (
              <div key={v.t} className="card reveal" style={{ display: "flex", gap: "1rem" }}>
                <span className="card__icon" aria-hidden="true">{v.icon}</span>
                <div>
                  <h3>{v.t}</h3>
                  <p className="muted">{v.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
