"use client";

import { useState } from "react";
import { categories, menu, type Category } from "@/data/menu";
import MenuCard from "./MenuCard";

export default function MenuGrid() {
  const [active, setActive] = useState<Category | "All">("All");
  const items = active === "All" ? menu : menu.filter((m) => m.category === active);

  return (
    <>
      <div className="filters" role="group" aria-label="Filter menu by category">
        {(["All", ...categories] as const).map((c) => (
          <button key={c} className="chip" aria-pressed={active === c} onClick={() => setActive(c)}>
            {c}
          </button>
        ))}
      </div>
      <p className="sr-only" role="status">
        Showing {items.length} {active === "All" ? "items" : `${active} items`}
      </p>
      <div className="grid grid--menu">
        {items.map((item) => (
          <MenuCard key={item.name} item={item} />
        ))}
      </div>
    </>
  );
}
