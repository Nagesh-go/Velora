"use client";

import { useMemo, useState } from "react";
import { useAdminStore } from "./useAdminStore";
import type { BookingStatus } from "@/lib/types";
import { inr, whatsappLink } from "@/lib/format";

const statuses: BookingStatus[] = ["pending", "confirmed", "completed", "cancelled"];

export function BookingsAdmin() {
  const { store, refresh } = useAdminStore();
  const [filter, setFilter] = useState<"all" | BookingStatus>("all");
  const [query, setQuery] = useState("");
  const [error, setError] = useState("");

  const filtered = useMemo(() => {
    if (!store) return [];
    const q = query.trim().toLowerCase();
    return store.bookings.filter((b) => {
      if (filter !== "all" && b.status !== filter) return false;
      if (!q) return true;
      return (
        b.reference.toLowerCase().includes(q) ||
        b.customerName.toLowerCase().includes(q) ||
        b.phone.toLowerCase().includes(q)
      );
    });
  }, [store, filter, query]);

  if (!store) return <p className="mt-8">Loading…</p>;

  async function patch(id: string, body: Record<string, string>) {
    setError("");
    const res = await fetch("/api/bookings", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, ...body }),
    });
    const data = await res.json();
    if (!res.ok) {
      setError(data.error || "Could not update booking.");
      return;
    }
    await refresh();
  }

  return (
    <div className="mt-8 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {(["all", ...statuses] as const).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setFilter(s)}
              className={`rounded-full px-4 py-1.5 text-xs uppercase tracking-[0.14em] ${
                filter === s ? "bg-ink text-ivory" : "bg-blush text-ink/75"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search ref, client, phone…"
          className="rounded-full border border-nude bg-white px-4 py-2 text-sm"
        />
      </div>
      {error && <p className="text-sm text-red-700">{error}</p>}
      <div className="overflow-x-auto rounded-3xl border border-nude bg-white">
        <table className="w-full min-w-[900px] text-sm">
          <thead className="bg-blush/60 text-left text-xs uppercase tracking-[0.12em]">
            <tr>
              <th className="p-3">Ref</th>
              <th className="p-3">Client</th>
              <th className="p-3">When</th>
              <th className="p-3">Total</th>
              <th className="p-3">Status</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 && (
              <tr>
                <td colSpan={6} className="p-6 text-center text-ink/50">
                  No bookings match this filter.
                </td>
              </tr>
            )}
            {filtered.map((b) => {
              const names = store.services
                .filter((s) => b.serviceIds.includes(s.id))
                .map((s) => s.name)
                .join(", ");
              const reminder = `Hi ${b.customerName}, reminder from VELORA: ${b.date} at ${b.timeSlot}. Ref ${b.reference}.`;
              return (
                <tr key={b.id} className="border-t border-nude align-top">
                  <td className="p-3">
                    {b.reference}
                    <p className="text-xs text-ink/50">{names}</p>
                    {b.offerCode && (
                      <p className="text-xs text-gold">
                        Offer {b.offerCode} (−{inr(b.discountAmount ?? 0)})
                      </p>
                    )}
                    {b.specialRequests && <p className="text-xs italic">{b.specialRequests}</p>}
                  </td>
                  <td className="p-3">
                    {b.customerName}
                    <p className="text-xs">{b.phone}</p>
                    <p className="text-xs">{b.email}</p>
                  </td>
                  <td className="p-3">
                    <input
                      type="date"
                      defaultValue={b.date}
                      className="rounded-lg border border-nude px-2 py-1"
                      onBlur={(e) => e.target.value !== b.date && patch(b.id, { date: e.target.value })}
                    />
                    <input
                      defaultValue={b.timeSlot}
                      className="mt-1 w-24 rounded-lg border border-nude px-2 py-1"
                      onBlur={(e) => e.target.value !== b.timeSlot && patch(b.id, { timeSlot: e.target.value })}
                    />
                  </td>
                  <td className="p-3">{inr(b.totalPrice)}</td>
                  <td className="p-3">
                    <select
                      value={b.status}
                      className="rounded-lg border border-nude px-2 py-1 capitalize"
                      onChange={(e) => patch(b.id, { status: e.target.value })}
                    >
                      {statuses.map((s) => (
                        <option key={s}>{s}</option>
                      ))}
                    </select>
                  </td>
                  <td className="p-3">
                    <a
                      className="text-xs uppercase tracking-[0.12em] text-gold"
                      href={whatsappLink(b.phone.startsWith("91") ? b.phone : `91${b.phone}`, reminder)}
                      target="_blank"
                    >
                      Remind
                    </a>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
