import Link from "next/link";
import JsonLd from "./JsonLd";
import { business } from "@/data/business";

type Props = {
  title: string;
  gu?: string;
  lead?: string;
  crumb: { name: string; path: string };
  children?: React.ReactNode;
};

export default function PageHero({ title, gu, lead, crumb, children }: Props) {
  return (
    <section className="pagehero">
      <div className="container">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <ol>
            <li><Link href="/">Home</Link></li>
            <li aria-current="page">{crumb.name}</li>
          </ol>
        </nav>
        <h1>{title}</h1>
        {gu && <p className="gu-sub" lang="gu">{gu}</p>}
        {lead && <p className="lead">{lead}</p>}
        {children}
      </div>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: `${business.siteUrl}/` },
            { "@type": "ListItem", position: 2, name: crumb.name, item: `${business.siteUrl}${crumb.path}` },
          ],
        }}
      />
    </section>
  );
}
