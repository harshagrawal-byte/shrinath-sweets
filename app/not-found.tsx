import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container notfound">
      <p style={{ fontSize: "3rem", margin: 0 }} aria-hidden="true">🥟</p>
      <h1>Page not found</h1>
      <p className="lead" style={{ marginInline: "auto" }}>This page has gone the way of the last kachori. Try one of these instead:</p>
      <div className="ctas">
        <Link className="btn btn--primary" href="/">Go home</Link>
        <Link className="btn btn--ghost" href="/menu">See the menu</Link>
      </div>
    </section>
  );
}
