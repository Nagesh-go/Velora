import type { Metadata } from "next";
import { ServicesExplorer } from "@/components/ServicesExplorer";
import { readStore } from "@/lib/store";

export const metadata: Metadata = { title: "Services & Pricing" };

export default function ServicesPage() {
  const { categories, services } = readStore();
  return (
    <div className="mx-auto max-w-7xl px-5 py-16">
      <p className="text-xs uppercase tracking-[0.28em] text-gold">Catalogue</p>
      <h1 className="font-display mt-3 text-5xl">Services & styles</h1>
      <p className="mt-4 max-w-2xl text-ink/70">
        Every look is priced transparently. Durations include prep. You can filter by category,
        search by name, and book directly from each card.
      </p>
      <ServicesExplorer categories={categories} services={services} />
    </div>
  );
}
