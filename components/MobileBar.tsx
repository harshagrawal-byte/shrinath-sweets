import { business, telHref, waHref } from "@/data/business";
import { PhoneIcon, PinIcon, WhatsAppIcon } from "./Icons";

export default function MobileBar() {
  return (
    <nav className="mobilebar" aria-label="Quick contact">
      <a href={telHref}>
        <PhoneIcon /> Call
      </a>
      {business.whatsappEnabled && (
        <a href={waHref("Hello Shrinath Sweets & Farsan, I would like to order:")} className="mobilebar__wa" target="_blank" rel="noopener">
          <WhatsAppIcon /> WhatsApp
        </a>
      )}
      <a href={business.directionsUrl} target="_blank" rel="noopener">
        <PinIcon /> Directions
      </a>
    </nav>
  );
}
