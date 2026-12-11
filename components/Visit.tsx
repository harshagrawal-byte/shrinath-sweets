import { business, fullAddress, telHref } from "@/data/business";
import Ctas from "./Ctas";
import MapEmbed from "./MapEmbed";

export default function Visit({ heading = "h2" }: { heading?: "h2" | "h3" }) {
  const H = heading;
  return (
    <div className="split">
      <div>
        <H>Find us in Govindnagar</H>
        <ul className="info">
          <li>
            <span className="info__icon" aria-hidden="true">📍</span>
            <span>
              <strong>Address</strong>
              {fullAddress}
              <br />
              <span className="muted">Landmark: near the Railway Crossing, Govindnagar</span>
            </span>
          </li>
          <li>
            <span className="info__icon" aria-hidden="true">📞</span>
            <span>
              <strong>Phone</strong>
              <a href={telHref}>{business.phoneDisplay}</a>
            </span>
          </li>
          <li>
            <span className="info__icon" aria-hidden="true">🕰️</span>
            <span>
              <strong>Timings</strong>
              {business.hours
                ? business.hours.map((h) => (
                    <span key={h.days} style={{ display: "block" }}>
                      {h.label}: {h.opens} – {h.closes}
                    </span>
                  ))
                : "Please call for today's timings."}
            </span>
          </li>
        </ul>
        <Ctas directions callLabel="Call us" />
      </div>
      <MapEmbed />
    </div>
  );
}
