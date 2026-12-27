import type { Metadata } from "next";
import { readStore } from "@/lib/store";
import Link from "next/link";

export const metadata: Metadata = { title: "Offers" };

export default function OffersPage() {
  const { offers } = readStore();
  const active = offers.filter((o) => o.active);
  return (
    <div className="mx-auto max-w-5xl px-5 py-16">
      <p className="text-xs uppercase tracking-[0.28em] text-gold">Seasonal</p>
      <h1 className="font-display mt-3 text-5xl">Offers</h1>
      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {active.map((o) => (
          <article key={o.id} className="rounded-3xl border border-nude bg-white p-8">
            <p className="text-xs uppercase tracking-[0.18em] text-gold">{o.code}</p>
            <h2 className="font-display mt-2 text-3xl">{o.title}</h2>
            <p className="mt-3 text-ink/70">{o.description}</p>
            {o.discountPercent > 0 && (
              <p className="mt-4 text-sm">{o.discountPercent}% off eligible services</p>
            )}
            <p className="mt-2 text-xs text-ink/45">Valid until {o.validUntil}</p>
            <div className="mt-6 flex flex-wrap gap-5">
              <Link
                href={`/book?offer=${encodeURIComponent(o.code)}`}
                className="text-xs uppercase tracking-[0.18em] text-gold"
              >
                Book with this offer →
              </Link>
              <Link
                href={`/orders?offer=${encodeURIComponent(o.code)}`}
                className="text-xs uppercase tracking-[0.18em] text-ink/60 hover:text-ink"
              >
                Apply to order →
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
