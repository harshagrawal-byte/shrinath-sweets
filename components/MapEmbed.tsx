import { business } from "@/data/business";

export default function MapEmbed() {
  return (
    <div className="map">
      <iframe
        title="Map showing Shrinath Sweets & Farsan near Railway Crossing, Govindnagar, Dahod"
        src={business.mapEmbedUrl}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
    </div>
  );
}
