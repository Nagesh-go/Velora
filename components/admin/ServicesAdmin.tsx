"use client";

import { useState } from "react";
import { v4 as uuid } from "uuid";
import { uploadImage, useAdminStore } from "./useAdminStore";
import type { Service } from "@/lib/types";
import { inr } from "@/lib/format";

export function ServicesAdmin() {
  const { store, save, saving } = useAdminStore();
  const [catName, setCatName] = useState("");
  const empty: Service = {
    id: "",
    categoryId: "",
    name: "",
    description: "",
    price: 0,
    durationMinutes: 60,
    imageUrl: "",
    featured: false,
    trending: false,
    bestseller: false,
  };
  const [form, setForm] = useState<Service>(empty);

  if (!store) return <p className="mt-8">Loading…</p>;

  async function addCategory() {
    if (!catName.trim() || !store) return;
    await save({
      categories: [
        ...store.categories,
        {
          id: uuid(),
          name: catName.trim(),
          slug: catName.trim().toLowerCase().replace(/\s+/g, "-"),
          description: "",
          sortOrder: store.categories.length + 1,
        },
      ],
    });
    setCatName("");
  }

  async function saveService() {
    if (!store || !form.name || !form.categoryId) return;
    const item = form.id ? form : { ...form, id: uuid() };
    const services = form.id
      ? store.services.map((s) => (s.id === form.id ? item : s))
      : [item, ...store.services];
    await save({ services });
    setForm({ ...empty, categoryId: form.categoryId });
  }

  return (
    <div className="mt-8 grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
      <div className="space-y-6">
        <div className="rounded-3xl border border-nude bg-white p-6">
          <h2 className="font-display text-2xl">New category</h2>
          <div className="mt-4 flex gap-2">
            <input
              value={catName}
              onChange={(e) => setCatName(e.target.value)}
              className="flex-1 rounded-2xl border border-nude px-4 py-2"
              placeholder="Category name"
            />
            <button onClick={addCategory} className="rounded-full bg-ink px-4 py-2 text-xs uppercase tracking-[0.14em] text-ivory">
              Add
            </button>
          </div>
          <ul className="mt-4 space-y-2 text-sm">
            {store.categories.map((c) => (
              <li key={c.id} className="flex justify-between">
                {c.name}
                <button
                  className="text-red-700"
                  onClick={() =>
                    save({
                      categories: store.categories.filter((x) => x.id !== c.id),
                      services: store.services.filter((s) => s.categoryId !== c.id),
                    })
                  }
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-3xl border border-nude bg-white p-6">
          <h2 className="font-display text-2xl">{form.id ? "Edit style" : "Add style"}</h2>
          <div className="mt-4 grid gap-3">
            <select
              value={form.categoryId}
              onChange={(e) => setForm({ ...form, categoryId: e.target.value })}
              className="rounded-2xl border border-nude px-4 py-2"
            >
              <option value="">Category</option>
              {store.categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
            <input className="rounded-2xl border border-nude px-4 py-2" placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            <textarea className="rounded-2xl border border-nude px-4 py-2" placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
            <input type="number" className="rounded-2xl border border-nude px-4 py-2" placeholder="Price INR" value={form.price} onChange={(e) => setForm({ ...form, price: Number(e.target.value) })} />
            <input type="number" className="rounded-2xl border border-nude px-4 py-2" placeholder="Duration minutes" value={form.durationMinutes} onChange={(e) => setForm({ ...form, durationMinutes: Number(e.target.value) })} />
            <input className="rounded-2xl border border-nude px-4 py-2" placeholder="Image URL" value={form.imageUrl} onChange={(e) => setForm({ ...form, imageUrl: e.target.value })} />
            <input
              type="file"
              accept="image/*"
              onChange={async (e) => {
                const file = e.target.files?.[0];
                if (!file) return;
                const url = await uploadImage(file);
                setForm((f) => ({ ...f, imageUrl: url }));
              }}
            />
            <label className="text-sm">
              <input type="checkbox" checked={form.featured} onChange={(e) => setForm({ ...form, featured: e.target.checked })} /> Featured
            </label>
            <label className="text-sm">
              <input type="checkbox" checked={form.trending} onChange={(e) => setForm({ ...form, trending: e.target.checked })} /> Trending
            </label>
            <label className="text-sm">
              <input type="checkbox" checked={form.bestseller} onChange={(e) => setForm({ ...form, bestseller: e.target.checked })} /> Bestseller
            </label>
            <button onClick={saveService} disabled={saving} className="rounded-full bg-gold py-3 text-xs uppercase tracking-[0.18em] text-ivory">
              {saving ? "Saving…" : "Save style"}
            </button>
          </div>
        </div>
      </div>
      <div className="space-y-3">
        {store.services.map((s) => (
          <div key={s.id} className="flex gap-4 rounded-2xl border border-nude bg-white p-4">
            <img src={s.imageUrl} alt="" className="h-16 w-16 rounded-xl object-cover" />
            <div className="flex-1">
              <p>{s.name}</p>
              <p className="text-sm text-gold">{inr(s.price)}</p>
            </div>
            <button className="text-sm" onClick={() => setForm(s)}>
              Edit
            </button>
            <button className="text-sm text-red-700" onClick={() => save({ services: store.services.filter((x) => x.id !== s.id) })}>
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
