"use client";

import { useAdminStore } from "./useAdminStore";
import { inr } from "@/lib/format";
import type { PaymentStatus } from "@/lib/types";

export function OrdersAdmin() {
  const { store, save } = useAdminStore();
  if (!store) return <p className="mt-8">Loading…</p>;

  return (
    <div className="mt-8 space-y-4">
      {store.orders.length === 0 && <p className="text-ink/50">No orders yet.</p>}
      {store.orders.map((o) => (
        <article key={o.id} className="rounded-3xl border border-nude bg-white p-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="text-xs uppercase tracking-[0.16em] text-gold">{o.reference}</p>
              <h2 className="font-display text-2xl">{o.customerName}</h2>
              <p className="text-sm">
                {o.phone} · {o.email}
              </p>
            </div>
            <select
              value={o.paymentStatus}
              onChange={(e) =>
                save({
                  orders: store.orders.map((x) =>
                    x.id === o.id ? { ...x, paymentStatus: e.target.value as PaymentStatus } : x,
                  ),
                })
              }
              className="rounded-xl border border-nude px-3 py-2"
            >
              {["pending", "paid", "failed", "refunded"].map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </div>
          <ul className="mt-4 text-sm">
            {o.items.map((i) => (
              <li key={i.serviceId}>
                {i.name} × {i.quantity} — {inr(i.price * i.quantity)}
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm">
            Total {inr(o.total)} · {o.paymentType} payable {inr(o.payable)}
          </p>
        </article>
      ))}
    </div>
  );
}
