import Link from "next/link";
import { business, telHref, waHref } from "@/data/business";
import { PhoneIcon, PinIcon, WhatsAppIcon } from "./Icons";

type Props = {
  menu?: boolean;
  directions?: boolean;
  waText?: string;
  callLabel?: string;
};

export default function Ctas({ menu = false, directions = false, waText, callLabel = "Call to order" }: Props) {
  return (
    <div className="ctas">
      <a className="btn btn--primary" href={telHref}>
        <PhoneIcon /> {callLabel}
      </a>
      {business.whatsappEnabled && (
        <a className="btn btn--wa" href={waHref(waText ?? "Hello Shrinath Sweets & Farsan, I would like to order:")} target="_blank" rel="noopener">
          <WhatsAppIcon /> WhatsApp
        </a>
      )}
      {directions && (
        <a className="btn btn--ghost" href={business.directionsUrl} target="_blank" rel="noopener">
          <PinIcon /> Get directions
        </a>
      )}
      {menu && (
        <Link className="btn btn--ghost" href="/menu">
          See the menu →
        </Link>
      )}
    </div>
  );
}
