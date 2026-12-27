"use client";

import { useEffect, useMemo, useState } from "react";
import type { PortfolioItem } from "@/lib/types";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

export function PortfolioGrid({ items }: { items: PortfolioItem[] }) {
  const cats = ["All", ...Array.from(new Set(items.map((i) => i.category)))];
  const [cat, setCat] = useState("All");
  const [active, setActive] = useState<PortfolioItem | null>(null);

  const filtered = useMemo(
    () => items.filter((i) => cat === "All" || i.category === cat),
    [items, cat],
  );

  const activeIndex = active ? filtered.findIndex((i) => i.id === active.id) : -1;

  useEffect(() => {
    if (!active) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setActive(null);
      if (e.key === "ArrowRight" && activeIndex >= 0) {
        setActive(filtered[(activeIndex + 1) % filtered.length]);
      }
      if (e.key === "ArrowLeft" && activeIndex >= 0) {
        setActive(filtered[(activeIndex - 1 + filtered.length) % filtered.length]);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, activeIndex, filtered]);

  return (
    <>
      <div className="mt-8 flex flex-wrap gap-2">
        {cats.map((c) => (
          <button
            key={c}
            onClick={() => setCat(c)}
            className={`rounded-full px-4 py-2 text-xs uppercase tracking-[0.14em] transition ${
              cat === c ? "bg-gold text-ivory" : "bg-blush hover:bg-nude/70"
            }`}
          >
            {c}
          </button>
        ))}
      </div>
      <div className="masonry mt-10">
        {filtered.map((item) => (
          <button
            key={item.id}
            onClick={() => setActive(item)}
            className="group relative block w-full overflow-hidden rounded-2xl text-left"
          >
            <div className="relative overflow-hidden rounded-2xl bg-blush/50">
              <img
                src={item.imageUrl}
                alt={item.title}
                loading="lazy"
                className="w-full object-cover transition duration-500 group-hover:scale-[1.03]"
              />
              {item.kind === "before_after" && (
                <span className="absolute left-3 top-3 rounded-full bg-ivory/90 px-3 py-1 text-[10px] uppercase tracking-[0.16em] text-gold">
                  Before & After
                </span>
              )}
            </div>
            <span className="mt-2 flex items-center justify-between text-sm text-ink/80">
              <span>{item.title}</span>
              <span className="text-[11px] uppercase tracking-[0.14em] text-ink/45">
                {item.category}
              </span>
            </span>
          </button>
        ))}
      </div>
      {active && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-ink/85 p-4 backdrop-blur-sm"
          onClick={() => setActive(null)}
        >
          <button
            className="absolute right-6 top-6 rounded-full bg-white/10 p-2 text-ivory hover:bg-white/20"
            aria-label="Close"
            onClick={() => setActive(null)}
          >
            <X />
          </button>
          {filtered.length > 1 && (
            <>
              <button
                className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-2.5 text-ivory hover:bg-white/20"
                aria-label="Previous"
                onClick={(e) => {
                  e.stopPropagation();
                  setActive(filtered[(activeIndex - 1 + filtered.length) % filtered.length]);
                }}
              >
                <ChevronLeft />
              </button>
              <button
                className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-2.5 text-ivory hover:bg-white/20"
                aria-label="Next"
                onClick={(e) => {
                  e.stopPropagation();
                  setActive(filtered[(activeIndex + 1) % filtered.length]);
                }}
              >
                <ChevronRight />
              </button>
            </>
          )}
          <div className="max-h-[90vh] max-w-5xl" onClick={(e) => e.stopPropagation()}>
            {active.kind === "before_after" && active.beforeUrl && active.afterUrl ? (
              <div className="grid gap-3 md:grid-cols-2">
                <figure>
                  <img src={active.beforeUrl} alt="Before" className="max-h-[72vh] w-full rounded-2xl object-cover" />
                  <figcaption className="mt-2 text-center text-xs uppercase tracking-[0.16em] text-ivory">
                    Before
                  </figcaption>
                </figure>
                <figure>
                  <img src={active.afterUrl} alt="After" className="max-h-[72vh] w-full rounded-2xl object-cover" />
                  <figcaption className="mt-2 text-center text-xs uppercase tracking-[0.16em] text-ivory">
                    After
                  </figcaption>
                </figure>
              </div>
            ) : (
              <img src={active.imageUrl} alt={active.title} className="max-h-[80vh] rounded-2xl object-contain" />
            )}
            <p className="mt-4 text-center font-display text-3xl text-ivory">{active.title}</p>
            <p className="mt-1 text-center text-xs uppercase tracking-[0.18em] text-nude/80">
              {active.category}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
