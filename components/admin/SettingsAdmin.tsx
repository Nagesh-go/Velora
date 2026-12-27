"use client";

import { useAdminStore } from "./useAdminStore";

export function SettingsAdmin() {
  const { store, save, saving } = useAdminStore();
  if (!store) return <p className="mt-8">Loading…</p>;
  const s = store.settings;

  function set<K extends keyof typeof s>(key: K, value: (typeof s)[K]) {
    save({ settings: { ...s, [key]: value } });
  }

  return (
    <div className="mt-8 grid gap-4 rounded-3xl border border-nude bg-white p-6 md:grid-cols-2">
      {(
        [
          ["studioName", "Studio name"],
          ["artistName", "Artist name"],
          ["tagline", "Tagline"],
          ["phone", "Phone"],
          ["email", "Email"],
          ["whatsapp", "WhatsApp (country code, no +)"],
          ["instagram", "Instagram URL"],
          ["address", "Address"],
          ["hoursNote", "Hours note"],
        ] as const
      ).map(([key, label]) => (
        <label key={key} className="text-sm">
          {label}
          <input
            defaultValue={String(s[key])}
            onBlur={(e) => set(key, e.target.value)}
            className="mt-1 w-full rounded-2xl border border-nude px-4 py-2"
          />
        </label>
      ))}
      <label className="text-sm md:col-span-2">
        About
        <textarea
          defaultValue={s.about}
          onBlur={(e) => set("about", e.target.value)}
          className="mt-1 min-h-32 w-full rounded-2xl border border-nude px-4 py-2"
        />
      </label>
      <label className="text-sm">
        Advance payment %
        <input
          type="number"
          defaultValue={s.advancePercent}
          onBlur={(e) => set("advancePercent", Number(e.target.value))}
          className="mt-1 w-full rounded-2xl border border-nude px-4 py-2"
        />
      </label>
      <p className="self-end text-xs text-ink/40">{saving ? "Saving…" : "Edits save when you leave a field."}</p>
    </div>
  );
}
