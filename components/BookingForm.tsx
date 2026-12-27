"use client";

import { useMemo, useState } from "react";
import type { StoreData } from "@/lib/types";
import { applyOffer, durationLabel, inr, whatsappLink } from "@/lib/format";

export function BookingForm({
  store,
  initialServiceId,
  initialOfferCode,
}: {
  store: StoreData;
  initialServiceId?: string;
  initialOfferCode?: string;
}) {
  const [serviceIds, setServiceIds] = useState<string[]>(
    initialServiceId ? [initialServiceId] : [],
  );
  const [date, setDate] = useState("");
  const [timeSlot, setTimeSlot] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [offerCode, setOfferCode] = useState(initialOfferCode ?? "");
  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "err">("idle");
  const [message, setMessage] = useState("");
  const [slots, setSlots] = useState<{ time: string; available: boolean }[]>([]);

  const selected = store.services.filter((s) => serviceIds.includes(s.id));
  const subtotal = selected.reduce((sum, s) => sum + s.price, 0);
  const totalMinutes = selected.reduce((sum, s) => sum + s.durationMinutes, 0);
  const { offer, discountAmount, total } = applyOffer(subtotal, store.offers, offerCode);
  const trimmedCode = offerCode.trim();
  const invalidOffer = trimmedCode.length > 0 && !offer;

  const minDate = useMemo(() => new Date().toISOString().slice(0, 10), []);

  async function loadSlots(nextDate: string) {
    setDate(nextDate);
    setTimeSlot("");
    const res = await fetch(`/api/slots?date=${nextDate}`);
    const data = await res.json();
    setSlots(data.slots ?? []);
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    const res = await fetch("/api/bookings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        serviceIds,
        date,
        timeSlot,
        customerName: name,
        phone,
        email,
        specialRequests: notes,
        offerCode: offer?.code,
      }),
    });
    const data = await res.json();
    if (!res.ok) {
      setStatus("err");
      setMessage(data.error || "Could not complete booking.");
      return;
    }
    setStatus("ok");
    setMessage(
      `Reserved. Your reference is ${data.booking.reference}. Status: ${data.booking.status}. We will confirm shortly by WhatsApp.`,
    );
    await loadSlots(date);
  }

  return (
    <form onSubmit={submit} className="mt-10 space-y-8">
      <div>
        <label className="text-xs uppercase tracking-[0.18em] text-gold">Services</label>
        <div className="mt-3 grid gap-3">
          {store.services.map((s) => {
            const on = serviceIds.includes(s.id);
            return (
              <label
                key={s.id}
                className={`flex cursor-pointer items-center gap-4 rounded-2xl border p-4 ${
                  on ? "border-gold bg-blush/50" : "border-nude bg-white"
                }`}
              >
                <input
                  type="checkbox"
                  checked={on}
                  onChange={() =>
                    setServiceIds((ids) =>
                      on ? ids.filter((id) => id !== s.id) : [...ids, s.id],
                    )
                  }
                />
                <img src={s.imageUrl} alt="" className="h-14 w-14 rounded-xl object-cover" />
                <div className="flex-1">
                  <p className="font-medium">{s.name}</p>
                  <p className="text-xs text-ink/50">{durationLabel(s.durationMinutes)}</p>
                </div>
                <span className="text-gold">{inr(s.price)}</span>
              </label>
            );
          })}
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <label className="text-xs uppercase tracking-[0.18em] text-gold">Date</label>
          <input
            required
            type="date"
            min={minDate}
            value={date}
            onChange={(e) => loadSlots(e.target.value)}
            className="mt-2 w-full rounded-2xl border border-nude bg-white px-4 py-3"
          />
        </div>
        <div>
          <label className="text-xs uppercase tracking-[0.18em] text-gold">Time</label>
          <div className="mt-2 flex flex-wrap gap-2">
            {date && slots.length === 0 && (
              <p className="text-sm text-ink/50">Studio closed or fully booked.</p>
            )}
            {slots.map((s) => (
              <button
                type="button"
                key={s.time}
                disabled={!s.available}
                onClick={() => setTimeSlot(s.time)}
                className={`rounded-full px-4 py-2 text-sm ${
                  timeSlot === s.time
                    ? "bg-gold text-ivory"
                    : s.available
                      ? "bg-blush"
                      : "cursor-not-allowed bg-nude/40 text-ink/30"
                }`}
              >
                {s.time}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <input
          required
          placeholder="Full name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="rounded-2xl border border-nude bg-white px-4 py-3"
        />
        <input
          required
          placeholder="Phone"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="rounded-2xl border border-nude bg-white px-4 py-3"
        />
        <input
          required
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="rounded-2xl border border-nude bg-white px-4 py-3"
        />
      </div>
      <textarea
        placeholder="Special requests — jewellery, allergies, reference looks"
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        className="min-h-28 w-full rounded-2xl border border-nude bg-white px-4 py-3"
      />

      <div className="grid gap-2 md:max-w-sm">
        <label className="text-xs uppercase tracking-[0.18em] text-gold">Offer code (optional)</label>
        <input
          placeholder="e.g. BRIDAL15"
          value={offerCode}
          onChange={(e) => setOfferCode(e.target.value)}
          className="rounded-2xl border border-nude bg-white px-4 py-3 uppercase"
        />
        {offer && (
          <p className="text-xs text-gold">
            Applied {offer.code} ({offer.discountPercent}% off · −{inr(discountAmount)})
          </p>
        )}
        {invalidOffer && <p className="text-xs text-red-700">Offer code is invalid or expired.</p>}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-blush p-6">
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-gold">
            Estimated total {totalMinutes > 0 ? `· ${durationLabel(totalMinutes)}` : ""}
          </p>
          <p className="font-display text-4xl">{inr(total)}</p>
          {discountAmount > 0 && (
            <p className="text-xs text-ink/60 line-through">{inr(subtotal)}</p>
          )}
        </div>
        <button
          disabled={status === "loading" || !serviceIds.length || !date || !timeSlot || invalidOffer}
          className="rounded-full bg-ink px-8 py-3 text-xs uppercase tracking-[0.2em] text-ivory disabled:opacity-40"
        >
          {status === "loading" ? "Reserving…" : "Confirm booking"}
        </button>
      </div>
      {message && status === "err" && <p className="text-sm text-red-700">{message}</p>}
      {message && status === "ok" && (
        <div className="rounded-3xl border border-gold/40 bg-blush/60 p-6 space-y-3">
          <p className="text-sm font-medium text-ink">{message}</p>
          <div className="flex flex-wrap gap-3">
            <a
              href={whatsappLink(
                store.settings.whatsapp,
                `Hi ${store.settings.studioName}, I just booked for ${date} at ${timeSlot}. ${message}`,
              )}
              target="_blank"
              className="rounded-full bg-gold px-5 py-2 text-xs uppercase tracking-[0.16em] text-ivory"
            >
              Confirm on WhatsApp
            </a>
            <button
              type="button"
              onClick={() => {
                setStatus("idle");
                setMessage("");
                setTimeSlot("");
                setNotes("");
              }}
              className="rounded-full border border-nude bg-white px-5 py-2 text-xs uppercase tracking-[0.16em] text-ink/75"
            >
              Book another slot
            </button>
          </div>
        </div>
      )}
      <p className="text-xs text-ink/45">
        Availability uses current studio hours
        {date ? ` · ${slots.length} slots for ${date}` : ""}.
      </p>
    </form>
  );
}
