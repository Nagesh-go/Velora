import Link from "next/link";
import type { Service } from "@/lib/types";
import { durationLabel, inr } from "@/lib/format";
import { QuickBookButton } from "./QuickBookButton";

export function ServiceCard({
  service,
  categoryName,
}: {
  service: Service;
  categoryName?: string;
}) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl border border-nude/80 bg-white/70 shadow-[var(--shadow-soft)]">
      <div className="relative aspect-[4/5] overflow-hidden bg-blush/50">
        <img
          src={service.imageUrl}
          alt={service.name}
          loading="lazy"
          className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
        />
        <div className="absolute left-4 top-4 flex flex-wrap gap-2">
          {service.bestseller && (
            <span className="rounded-full bg-ivory/90 px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-gold backdrop-blur-sm">
              Bestseller
            </span>
          )}
          {service.trending && !service.bestseller && (
            <span className="rounded-full bg-ink/80 px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-ivory backdrop-blur-sm">
              Trending
            </span>
          )}
        </div>
      </div>
      <div className="flex flex-1 flex-col space-y-3 p-5">
        {categoryName && (
          <p className="text-[11px] uppercase tracking-[0.18em] text-gold">{categoryName}</p>
        )}
        <h3 className="font-display text-2xl">{service.name}</h3>
        <p className="flex-1 text-sm leading-6 text-ink/70">{service.description}</p>
        <div className="flex items-center justify-between border-t border-nude/50 pt-3 text-sm">
          <span className="font-medium text-gold">{inr(service.price)}</span>
          <span className="text-ink/50">{durationLabel(service.durationMinutes)}</span>
        </div>
        <div className="grid grid-cols-2 gap-2 pt-1">
          <QuickBookButton service={service} />
          <Link
            href={`/orders?service=${service.id}`}
            className="rounded-full border border-nude py-2.5 text-center text-[11px] uppercase tracking-[0.18em] text-ink/80 transition hover:border-primary hover:text-primary"
          >
            Add to order
          </Link>
        </div>
      </div>
    </article>
  );
}
