import type { MenuItem } from "@/data/menu";

export default function MenuCard({ item }: { item: MenuItem }) {
  return (
    <article className="card menucard">
      <div className="menucard__emoji" aria-hidden="true">{item.emoji}</div>
      <div>
        <p className="menucard__cat">{item.category}</p>
        <h3 className="menucard__name">{item.name}</h3>
        <p className="menucard__gu" lang="gu">{item.gu}</p>
        <p className="menucard__desc">{item.description}</p>
        {item.price && <p className="menucard__price">{item.price}</p>}
      </div>
    </article>
  );
}
