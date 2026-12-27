"use client";

import { useMemo, useState } from "react";
import type { Category, Service } from "@/lib/types";
import { ServiceCard } from "./ServiceCard";

type SortMode = "curated" | "price-asc" | "price-desc";

export function ServicesExplorer({
  categories,
  services,
}: {
  categories: Category[];
  services: Service[];
}) {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("all");
  const [sort, setSort] = useState<SortMode>("curated");

  const categoryMap = useMemo(
    () => new Map(categories.map((c) => [c.id, c.name])),
    [categories],
  );

  const filtered = useMemo(() => {
    const list = services.filter((s) => {
      const matchCat = cat === "all" || s.categoryId === cat;
      const matchQ =
        !q ||
        s.name.toLowerCase().includes(q.toLowerCase()) ||
        s.description.toLowerCase().includes(q.toLowerCase());
      return matchCat && matchQ;
    });
    if (sort === "price-asc") return [...list].sort((a, b) => a.price - b.price);
    if (sort === "price-desc") return [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [services, cat, q, sort]);

  return (
    <div className="mt-10">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-1 flex-col gap-4 md:flex-row md:items-center">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search styles…"
            className="w-full rounded-full border border-nude bg-white px-5 py-3 outline-none focus:border-gold md:max-w-sm"
          />
          <select
            aria-label="Sort services"
            value={sort}
            onChange={(e) => setSort(e.target.value as SortMode)}
            className="rounded-full border border-nude bg-white px-4 py-3 text-sm outline-none focus:border-gold"
          >
            <option value="curated">Curated order</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>
        <p className="text-xs uppercase tracking-[0.16em] text-ink/50">
          {filtered.length} {filtered.length === 1 ? "style" : "styles"}
        </p>
      </div>
      <div className="mt-4 flex gap-2 overflow-x-auto pb-1">
        <button
          onClick={() => setCat("all")}
          className={`rounded-full px-4 py-2 text-xs uppercase tracking-[0.14em] transition ${
            cat === "all" ? "bg-ink text-ivory" : "bg-blush text-ink hover:bg-nude/70"
          }`}
        >
          All
        </button>
        {categories.map((c) => (
          <button
            key={c.id}
            onClick={() => setCat(c.id)}
            className={`whitespace-nowrap rounded-full px-4 py-2 text-xs uppercase tracking-[0.14em] transition ${
              cat === c.id ? "bg-ink text-ivory" : "bg-blush text-ink hover:bg-nude/70"
            }`}
          >
            {c.name}
          </button>
        ))}
      </div>
      <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((s) => (
          <ServiceCard key={s.id} service={s} categoryName={categoryMap.get(s.categoryId)} />
        ))}
      </div>
      {filtered.length === 0 && (
        <div className="py-16 text-center">
          <p className="text-ink/50">No styles match that search.</p>
          <button
            type="button"
            onClick={() => {
              setQ("");
              setCat("all");
            }}
            className="mt-4 rounded-full border border-nude px-5 py-2 text-xs uppercase tracking-[0.16em] text-gold hover:border-gold"
          >
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}
