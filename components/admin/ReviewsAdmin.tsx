"use client";

import { useAdminStore } from "./useAdminStore";

export function ReviewsAdmin() {
  const { store, save } = useAdminStore();
  if (!store) return <p className="mt-8">Loading…</p>;

  return (
    <div className="mt-8 space-y-4">
      {store.reviews.map((r) => (
        <article key={r.id} className="rounded-3xl border border-nude bg-white p-6">
          <p className="text-gold">{"★".repeat(r.rating)}</p>
          <p className="mt-2">{r.comment}</p>
          <p className="mt-2 text-sm text-ink/50">{r.name}</p>
          <div className="mt-3 flex gap-3 text-sm">
            <button onClick={() => save({ reviews: store.reviews.map((x) => x.id === r.id ? { ...x, approved: !x.approved } : x) })}>
              {r.approved ? "Hide" : "Approve"}
            </button>
            <button className="text-red-700" onClick={() => save({ reviews: store.reviews.filter((x) => x.id !== r.id) })}>
              Delete
            </button>
          </div>
        </article>
      ))}
    </div>
  );
}
