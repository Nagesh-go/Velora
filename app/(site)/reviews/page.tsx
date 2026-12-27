import type { Metadata } from "next";
import { ReviewForm } from "@/components/ReviewForm";
import { readStore } from "@/lib/store";

export const metadata: Metadata = { title: "Customer Reviews" };

export default function ReviewsPage() {
  const { reviews } = readStore();
  const approved = reviews.filter((r) => r.approved);
  return (
    <div className="mx-auto max-w-5xl px-5 py-16">
      <p className="text-xs uppercase tracking-[0.28em] text-gold">Kind words</p>
      <h1 className="font-display mt-3 text-5xl">Customer reviews</h1>
      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {approved.map((r) => (
          <blockquote key={r.id} className="rounded-3xl bg-blush/70 p-8">
            <p className="text-gold">{"★".repeat(r.rating)}</p>
            <p className="mt-4 leading-7 text-ink/80">{r.comment}</p>
            <footer className="mt-6 text-xs uppercase tracking-[0.16em]">{r.name}</footer>
          </blockquote>
        ))}
      </div>
      <ReviewForm />
    </div>
  );
}
