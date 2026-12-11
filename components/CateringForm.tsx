"use client";

import { FormEvent } from "react";
import { business, waHref } from "@/data/business";

export default function CateringForm() {
  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const lines = [
      `Catering enquiry for ${business.name}`,
      `Name: ${f.get("name")}`,
      `Phone: ${f.get("phone")}`,
      `Occasion: ${f.get("occasion")}`,
      `Date: ${f.get("date")}`,
      `Guests: ${f.get("guests")}`,
      `Items: ${f.get("items") || "-"}`,
    ];
    window.open(waHref(lines.join("\n")), "_blank", "noopener");
  }

  return (
    <form className="card form" onSubmit={onSubmit}>
      <h3>Send an enquiry on WhatsApp</h3>
      <p className="muted">Fill this in and WhatsApp opens with your details ready to send. Nothing is stored on this website.</p>
      <div className="form__grid">
        <label>
          Your name
          <input name="name" required autoComplete="name" />
        </label>
        <label>
          Phone
          <input name="phone" type="tel" required autoComplete="tel" inputMode="tel" />
        </label>
        <label>
          Occasion
          <select name="occasion" defaultValue="Wedding">
            {["Wedding", "Engagement", "Puja / Katha", "Birthday", "Office event", "Festival", "Other"].map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </label>
        <label>
          Date
          <input name="date" type="date" required />
        </label>
        <label>
          Number of guests
          <input name="guests" type="number" min={1} required inputMode="numeric" />
        </label>
        <label className="form__full">
          Items you want
          <textarea name="items" rows={3} placeholder="e.g. kachori, samosa, jalebi, mixed namkeen" />
        </label>
      </div>
      <button className="btn btn--wa" type="submit">
        Send on WhatsApp
      </button>
    </form>
  );
}
