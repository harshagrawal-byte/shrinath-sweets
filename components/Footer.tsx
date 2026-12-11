import Link from "next/link";
import Logo, { GujaratiLogo } from "./Logo";
import { business, fullAddress, nav, telHref } from "@/data/business";
import { FacebookIcon } from "./Icons";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div>
          <Logo variant="footer" />
          <div className="footer__gu">
            <GujaratiLogo />
          </div>
          <p className="footer__tag">Fresh farsan, sweet moments.</p>
        </div>
        <address className="footer__nap">
          <strong>{business.name}</strong>
          <span>{fullAddress}</span>
          <a href={telHref}>{business.phoneDisplay}</a>
        </address>
        <nav aria-label="Footer">
          <ul className="footer__links">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href}>{n.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="footer__social">
          <a href={business.facebook} target="_blank" rel="noopener">
            <FacebookIcon /> Facebook
          </a>
          <a href={business.justdial} target="_blank" rel="noopener">
            Justdial
          </a>
        </div>
      </div>
      <div className="container footer__bottom">
        © {new Date().getFullYear()} {business.name}, Dahod. All rights reserved.
      </div>
    </footer>
  );
}
