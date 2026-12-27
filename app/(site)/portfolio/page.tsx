import type { Metadata } from "next";
import { PortfolioGrid } from "@/components/PortfolioGrid";
import { readStore } from "@/lib/store";

export const metadata: Metadata = { title: "My Portfolio" };

export default function PortfolioPage() {
  const { portfolio } = readStore();
  return (
    <div className="mx-auto max-w-7xl px-5 py-16">
      <p className="text-xs uppercase tracking-[0.28em] text-gold">My work</p>
      <h1 className="font-display mt-3 text-5xl">A visual studio</h1>
      <p className="mt-4 max-w-2xl text-ink/70">
        Bridal, party, hair and before-after transformations. Click any frame to enlarge.
      </p>
      <PortfolioGrid items={portfolio} />
    </div>
  );
}
