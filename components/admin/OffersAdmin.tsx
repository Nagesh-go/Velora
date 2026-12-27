"use client";

import { useState } from "react";
import { v4 as uuid } from "uuid";
import { useAdminStore } from "./useAdminStore";

export function OffersAdmin() {
  const { store, save } = useAdminStore();
  const [title, setTitle] = useState("");
  const [code, setCode] = useState("");
  const [description, setDescription] = useState("");
  const [percent, setPercent] = useState(10);
  if (!store) return <p className="mt-8">Loading…</p>;

  return (
    <div className="mt-8">
      <div className="grid gap-3 rounded-3xl border border-nude bg-white p-6 md:grid-cols-2">
        <input className="rounded-2xl border border-nude px-4 py-2" placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
        <input className="rounded-2xl border border-nude px-4 py-2" placeholder="Code" value={code} onChange={(e) => setCode(e.target.value)} />
        <input className="rounded-2xl border border-nude px-4 py-2 md:col-span-2" placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} />
        <input type="number" className="rounded-2xl border border-nude px-4 py-2" value={percent} onChange={(e) => setPercent(Number(e.target.value))} />
        <button
          onClick={() => {
            if (!title) return;
            save({
              offers: [
                {
                  id: uuid(),
                  title,
                  code,
                  description,
                  discountPercent: percent,
                  active: true,
                  validUntil: "2027-12-31",
                },
                ...store.offers,
              ],
            });
            setTitle("");
            setCode("");
            setDescription("");
          }}
          className="rounded-full bg-ink text-xs uppercase tracking-[0.16em] text-ivory"
        >
          Create offer
        </button>
      </div>
      <div className="mt-6 space-y-3">
        {store.offers.map((o) => (
          <div key={o.id} className="flex items-center justify-between rounded-2xl border border-nude bg-white p-4">
            <div>
              <p>{o.title} · {o.code}</p>
              <p className="text-sm text-ink/50">{o.description}</p>
            </div>
            <div className="flex gap-3">
              <button onClick={() => save({ offers: store.offers.map((x) => x.id === o.id ? { ...x, active: !x.active } : x) })}>
                {o.active ? "Deactivate" : "Activate"}
              </button>
              <button className="text-red-700" onClick={() => save({ offers: store.offers.filter((x) => x.id !== o.id) })}>
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
