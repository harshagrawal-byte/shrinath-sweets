import Image from "next/image";
import Link from "next/link";

// Owner-supplied logos (originals in app/Assets). Both are 1536px wide on a black background.
export const logoEnglish = { src: "/images/logo-shrinath-english.jpg", width: 1536, height: 687 };
export const logoGujarati = { src: "/images/logo-shrinath-gujarati.jpg", width: 1536, height: 624 };

export default function Logo({ variant = "header" }: { variant?: "header" | "footer" }) {
  const height = variant === "header" ? 52 : 72;
  const width = Math.round((height * logoEnglish.width) / logoEnglish.height);
  return (
    <Link href="/" className={`logo logo--${variant}`} aria-label="Shrinath Sweets & Farsan, home">
      <Image
        src={logoEnglish.src}
        alt=""
        width={width}
        height={height}
        sizes={`${width}px`}
        priority={variant === "header"}
        className="logo__img"
      />
      <span className="logo__text" aria-hidden="true">
        <span className="logo__name">Shrinath</span>
        <span className="logo__sub">Sweets &amp; Farsan</span>
      </span>
    </Link>
  );
}

export function GujaratiLogo() {
  const height = 64;
  const width = Math.round((height * logoGujarati.width) / logoGujarati.height);
  return (
    <Image
      lang="gu"
      src={logoGujarati.src}
      alt="શ્રીનાથ સ્વીટ્સ એન્ડ ફરસાણ"
      width={width}
      height={height}
      sizes={`${width}px`}
      className="logo__img"
    />
  );
}
