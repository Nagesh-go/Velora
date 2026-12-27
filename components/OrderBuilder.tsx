"use client";

import { useMemo, useState } from "react";
import type { Category, Offer, PaymentType, Service } from "@/lib/types";
import { applyOffer, durationLabel, inr } from "@/lib/format";

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => { open: () => void };
  }
}

export function OrderBuilder({
  services,
  categories,
  offers,
  advancePercent,
  razorpayKey,
  initialOfferCode,
  initialServiceId,
}: {
  services: Service[];
  categories: Category[];
  offers: Offer[];
  advancePercent: number;
  razorpayKey?: string;
  initialOfferCode?: string;
  initialServiceId?: string;
}) {
  const [qty, setQty] = useState<Record<string, number>>(
    initialServiceId ? { [initialServiceId]: 1 } : {},
  );
  const [cat, setCat] = useState("all");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [offerCode, setOfferCode] = useState(initialOfferCode ?? "");
  const [paymentType, setPaymentType] = useState<PaymentType>("advance");
  const [submitting, setSubmitting] = useState(false);
  const [isError, setIsError] = useState(false);
  const [message, setMessage] = useState("");

  const items = useMemo(
    () =>
      services
        .filter((s) => (qty[s.id] || 0) > 0)
        .map((s) => ({ serviceId: s.id, name: s.name, price: s.price, quantity: qty[s.id] })),
    [services, qty],
  );
  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const { offer, discountAmount, total } = applyOffer(subtotal, offers, offerCode);
  const trimmedCode = offerCode.trim();
  const invalidOffer = trimmedCode.length > 0 && !offer;
  const payable = paymentType === "full" ? total : Math.round((total * advancePercent) / 100);

  async function loadRazorpay() {
    if (window.Razorpay) return true;
    await new Promise<void>((resolve, reject) => {
      const s = document.createElement("script");
      s.src = "https://checkout.razorpay.com/v1/checkout.js";
      s.onload = () => resolve();
      s.onerror = () => reject();
      document.body.appendChild(s);
    });
    return true;
  }

  async function checkout() {
    setMessage("");
    setIsError(false);
    setSubmitting(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items,
          customerName: name,
          phone,
          email,
          paymentType,
          offerCode: offer?.code,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setIsError(true);
        setMessage(data.error || "Order failed.");
        return;
      }

      if (data.demo || !razorpayKey) {
        setMessage(`Order ${data.order.reference} confirmed (${data.order.paymentStatus}). Payable ${inr(payable)}.`);
        setQty({});
        return;
      }

      await loadRazorpay();
      const rzp = new window.Razorpay!({
        key: razorpayKey,
        amount: data.razorpay.amount,
        currency: "INR",
        name: "VELORA",
        order_id: data.razorpay.id,
        prefill: { name, email, contact: phone },
        handler: async (response: { razorpay_payment_id: string; razorpay_order_id: string; razorpay_signature: string }) => {
          const verify = await fetch("/api/payments/verify", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ ...response, orderId: data.order.id }),
          });
          const v = await verify.json();
          setIsError(!v.ok);
          setMessage(v.ok ? `Payment received. Order ${data.order.reference}.` : "Payment verification failed.");
          if (v.ok) setQty({});
        },
      });
      rzp.open();
    } finally {
      setSubmitting(false);
    }
  }

  const filteredServices = useMemo(
    () => (cat === "all" ? services : services.filter((s) => s.categoryId === cat)),
    [services, cat],
  );

  const totalCount = items.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <div className="mt-10 grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
      <div className="min-w-0 space-y-4">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setCat("all")}
            className={`rounded-full px-4 py-1.5 text-xs uppercase tracking-[0.14em] ${
              cat === "all" ? "bg-ink text-ivory" : "bg-blush text-ink"
            }`}
          >
            All
          </button>
          {categories.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setCat(c.id)}
              className={`whitespace-nowrap rounded-full px-4 py-1.5 text-xs uppercase tracking-[0.14em] ${
                cat === c.id ? "bg-ink text-ivory" : "bg-blush text-ink"
              }`}
            >
              {c.name}
            </button>
          ))}
        </div>
        <div className="space-y-3">
          {filteredServices.map((s) => (
            <div key={s.id} className="flex items-center gap-4 rounded-2xl border border-nude bg-white p-4">
              <img src={s.imageUrl} alt={s.name} loading="lazy" className="h-16 w-16 rounded-xl bg-blush/50 object-cover" />
              <div className="flex-1">
                <p className="font-medium">{s.name}</p>
                <p className="text-xs text-ink/50">{durationLabel(s.durationMinutes)}</p>
                <p className="text-sm text-gold">{inr(s.price)}</p>
              </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                className="h-8 w-8 rounded-full bg-blush"
                onClick={() => setQty((q) => ({ ...q, [s.id]: Math.max(0, (q[s.id] || 0) - 1) }))}
              >
                −
              </button>
              <span className="w-6 text-center">{qty[s.id] || 0}</span>
              <button
                type="button"
                className="h-8 w-8 rounded-full bg-blush"
                onClick={() => setQty((q) => ({ ...q, [s.id]: (q[s.id] || 0) + 1 }))}
              >
                +
              </button>
            </div>
          </div>
          ))}
        </div>
      </div>
      <aside id="order-summary" className="h-fit space-y-4 rounded-3xl bg-blush p-6 lg:sticky lg:top-24">
        <h2 className="font-display text-3xl">Summary</h2>
        {items.length === 0 && <p className="text-sm text-ink/50">Add at least one service.</p>}
        {items.map((i) => (
          <div key={i.serviceId} className="flex justify-between text-sm">
            <span>
              {i.name} × {i.quantity}
            </span>
            <span>{inr(i.price * i.quantity)}</span>
          </div>
        ))}
        <input
          className="w-full rounded-2xl border border-nude bg-white px-4 py-3 uppercase"
          placeholder="Offer code (optional)"
          value={offerCode}
          onChange={(e) => setOfferCode(e.target.value)}
        />
        {offer && (
          <p className="text-xs text-gold">
            Applied {offer.code} ({offer.discountPercent}% off · −{inr(discountAmount)})
          </p>
        )}
        {invalidOffer && <p className="text-xs text-red-700">Offer code is invalid or expired.</p>}
        <p className="text-lg">Total {inr(total)}</p>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setPaymentType("advance")}
            className={`rounded-full px-4 py-2 text-xs uppercase tracking-[0.14em] ${paymentType === "advance" ? "bg-ink text-ivory" : "bg-white"}`}
          >
            Advance {advancePercent}%
          </button>
          <button
            type="button"
            onClick={() => setPaymentType("full")}
            className={`rounded-full px-4 py-2 text-xs uppercase tracking-[0.14em] ${paymentType === "full" ? "bg-ink text-ivory" : "bg-white"}`}
          >
            Pay in full
          </button>
        </div>
        <p className="text-gold">Payable now {inr(payable)}</p>
        <input className="w-full rounded-2xl border border-nude bg-white px-4 py-3" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
        <input className="w-full rounded-2xl border border-nude bg-white px-4 py-3" placeholder="Phone" value={phone} onChange={(e) => setPhone(e.target.value)} />
        <input className="w-full rounded-2xl border border-nude bg-white px-4 py-3" placeholder="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <button
          disabled={submitting || !items.length || !name || !phone || !email || invalidOffer}
          onClick={checkout}
          className="w-full rounded-full bg-gold py-3 text-xs uppercase tracking-[0.2em] text-ivory disabled:opacity-40"
        >
          {submitting ? "Processing…" : "Place order"}
        </button>
        {message && <p className={`text-sm ${isError ? "text-red-700" : "text-gold"}`}>{message}</p>}
      </aside>
      {totalCount > 0 && (
        <a
          href="#order-summary"
          className="fixed bottom-5 left-5 z-40 flex items-center gap-3 rounded-full bg-ink px-5 py-3 text-xs uppercase tracking-[0.16em] text-ivory shadow-lg lg:hidden"
        >
          <span>{totalCount} selected</span>
          <span className="text-nude">·</span>
          <span className="text-gold">{inr(payable)}</span>
          <span>Summary ↓</span>
        </a>
      )}
    </div>
  );
}
