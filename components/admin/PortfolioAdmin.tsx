"use client";

import { useState } from "react";
import { v4 as uuid } from "uuid";
import { uploadImage, useAdminStore } from "./useAdminStore";
import type { PortfolioItem } from "@/lib/types";

export function PortfolioAdmin() {
  const { store, save } = useAdminStore();
  const [form, setForm] = useState<Partial<PortfolioItem>>({ kind: "look", category: "Bridal" });
  const [error, setError] = useState("");
  if (!store) return <p className="mt-8">Loading…</p>;

  async function handleUpload(file: File | undefined, field: "imageUrl" | "beforeUrl" | "afterUrl") {
    if (!file) return;
    setError("");
    try {
      const url = await uploadImage(file);
      setForm((x) => ({ ...x, [field]: url }));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed.");
    }
  }

  async function add() {
    if (!store || !form.title || !form.imageUrl) return;
    const item: PortfolioItem = {
      id: uuid(),
      title: form.title,
      category: form.category || "Makeup",
      imageUrl: form.imageUrl,
      beforeUrl: form.beforeUrl,
      afterUrl: form.afterUrl,
      kind: form.kind === "before_after" ? "before_after" : "look",
    };
    await save({ portfolio: [item, ...store.portfolio] });
    setForm({ kind: "look", category: "Bridal" });
  }

  return (
    <div className="mt-8">
      <div className="grid gap-3 rounded-3xl border border-nude bg-white p-6 md:grid-cols-2">
        <input className="rounded-2xl border border-nude px-4 py-2" placeholder="Title" value={form.title || ""} onChange={(e) => setForm({ ...form, title: e.target.value })} />
        <input className="rounded-2xl border border-nude px-4 py-2" placeholder="Category" value={form.category || ""} onChange={(e) => setForm({ ...form, category: e.target.value })} />
        <select className="rounded-2xl border border-nude px-4 py-2" value={form.kind} onChange={(e) => setForm({ ...form, kind: e.target.value as PortfolioItem["kind"] })}>
          <option value="look">Look</option>
          <option value="before_after">Before & after</option>
        </select>
        <input className="rounded-2xl border border-nude px-4 py-2" placeholder="Image URL" value={form.imageUrl || ""} onChange={(e) => setForm({ ...form, imageUrl: e.target.value })} />
        <label className="text-sm">
          Upload main
          <input type="file" accept="image/*" onChange={(e) => handleUpload(e.target.files?.[0], "imageUrl")} />
        </label>
        {form.kind === "before_after" && (
          <>
            <input className="rounded-2xl border border-nude px-4 py-2" placeholder="Before URL" value={form.beforeUrl || ""} onChange={(e) => setForm({ ...form, beforeUrl: e.target.value })} />
            <input className="rounded-2xl border border-nude px-4 py-2" placeholder="After URL" value={form.afterUrl || ""} onChange={(e) => setForm({ ...form, afterUrl: e.target.value })} />
            <label className="text-sm">
              Upload before
              <input type="file" accept="image/*" onChange={(e) => handleUpload(e.target.files?.[0], "beforeUrl")} />
            </label>
            <label className="text-sm">
              Upload after
              <input type="file" accept="image/*" onChange={(e) => handleUpload(e.target.files?.[0], "afterUrl")} />
            </label>
          </>
        )}
        {error && <p className="text-sm text-red-700 md:col-span-2">{error}</p>}
        <button onClick={add} className="rounded-full bg-ink py-2 text-xs uppercase tracking-[0.16em] text-ivory">
          Add photograph
        </button>
      </div>
      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {store.portfolio.map((p) => (
          <figure key={p.id} className="overflow-hidden rounded-2xl border border-nude bg-white">
            <img src={p.imageUrl} alt={p.title} className="aspect-square w-full object-cover" />
            <figcaption className="flex items-center justify-between p-3 text-sm">
              {p.title}
              <button className="text-red-700" onClick={() => save({ portfolio: store.portfolio.filter((x) => x.id !== p.id) })}>
                Delete
              </button>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
