import Link from "next/link";

export function LogoMark({ size = 48 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <circle cx="32" cy="32" r="31" fill="#7A1F2B" />
      <circle cx="32" cy="32" r="26" fill="none" stroke="#F4B81C" strokeWidth="2.5" strokeDasharray="3 3.2" />
      <text x="32" y="42" textAnchor="middle" fontSize="27" fontWeight="700" fill="#F4B81C" fontFamily="var(--font-body), sans-serif">
        શ્રી
      </text>
    </svg>
  );
}

export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className={`logo${light ? " logo--light" : ""}`} aria-label="Shrinath Sweets & Farsan, home">
      <LogoMark />
      <span className="logo__text">
        <span className="logo__name">Shrinath</span>
        <span className="logo__sub">Sweets &amp; Farsan</span>
      </span>
    </Link>
  );
}
