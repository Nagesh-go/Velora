"use client";

import Link from "next/link";
import { useState } from "react";
import { X } from "lucide-react";
import type { Service } from "@/lib/types";
import { durationLabel, inr } from "@/lib/format";

export function QuickBookButton({
  service,
  label = "Book now",
  className = "rounded-full bg-primary py-2.5 text-center text-[11px] uppercase tracking-[0.18em] text-ivory transition hover:bg-primary-deep",
}: {
  service: Service;
  label?: string;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const [date, setDate] = useState("");
  const [timeSlot, setTimeSlot] = useState("");
  const [slots, setSlots] = useState<{ time: string; available: boolean }[]>([]);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "err">("idle");
  const [message, setMessage] = useState("");

  const minDate = new Date().toISOString().slice(0, 10);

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
    setMessage("");
    const res = await fetch("/api/bookings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        serviceIds: [service.id],
        date,
        timeSlot,
        customerName: name,
        phone,
        email,
        specialRequests: "",
      }),
    });
    const data = await res.json();
    if (!res.ok) {
      setStatus("err");
      setMessage(data.error || "Could not complete booking.");
      return;
    }
    setStatus("ok");
    setMessage(`Slot reserved! Reference ${data.booking.reference} confirmed.`);
  }

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className={className}>
        {label}
      </button>

      {open && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-ink/50 p-4 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        >
          <div
            className="w-full max-w-lg rounded-3xl border border-nude bg-white p-6 shadow-xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-primary">
                  Instant Slot Request
                </p>
                <h2 className="font-display mt-1 text-3xl text-ink">{service.name}</h2>
                <p className="mt-1 text-xs uppercase tracking-[0.14em] text-ink/60">
                  {inr(service.price)} · {durationLabel(service.durationMinutes)}
                </p>
              </div>
              <button
                type="button"
                aria-label="Close booking dialog"
                onClick={() => setOpen(false)}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-nude bg-blush/60 text-ink hover:bg-nude/50"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={submit} className="mt-6 space-y-4">
              <div>
                <label className="text-xs uppercase tracking-[0.14em] text-ink/70">
                  Preferred Date
                </label>
                <input
                  type="date"
                  required
                  min={minDate}
                  value={date}
                  onChange={(e) => loadSlots(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-nude bg-ivory px-4 py-2.5 text-sm outline-none focus:border-primary"
                />
              </div>

              {date && (
                <div>
                  <label className="text-xs uppercase tracking-[0.14em] text-ink/70">
                    Available Time Slots
                  </label>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {slots.length === 0 && (
                      <p className="text-xs text-ink/50">Studio closed or fully booked.</p>
                    )}
                    {slots.map((s) => (
                      <button
                        key={s.time}
                        type="button"
                        disabled={!s.available}
                        onClick={() => setTimeSlot(s.time)}
                        className={`rounded-full px-3.5 py-1.5 text-xs transition ${
                          timeSlot === s.time
                            ? "bg-primary text-ivory"
                            : s.available
                              ? "bg-blush text-ink hover:bg-nude"
                              : "cursor-not-allowed bg-nude/40 text-ink/30"
                        }`}
                      >
                        {s.time}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="grid gap-3 sm:grid-cols-2">
                <input
                  type="text"
                  required
                  placeholder="Your Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="rounded-xl border border-nude bg-ivory px-4 py-2.5 text-sm outline-none focus:border-primary"
                />
                <input
                  type="tel"
                  required
                  placeholder="Phone Number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="rounded-xl border border-nude bg-ivory px-4 py-2.5 text-sm outline-none focus:border-primary"
                />
              </div>
              <input
                type="email"
                required
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-nude bg-ivory px-4 py-2.5 text-sm outline-none focus:border-primary"
              />

              {message && (
                <div
                  className={`rounded-xl border p-3 text-sm ${
                    status === "err"
                      ? "border-red-200 bg-red-50 text-red-700"
                      : "border-nude bg-blush/60 text-ink"
                  }`}
                >
                  {message}
                </div>
              )}

              <button
                type="submit"
                disabled={status === "loading" || !date || !timeSlot}
                className="w-full rounded-full bg-primary py-3 text-xs uppercase tracking-[0.18em] text-ivory transition hover:bg-primary-deep disabled:opacity-40"
              >
                {status === "loading" ? "Reserving…" : "Confirm Appointment Request"}
              </button>

              <p className="text-center text-xs text-ink/55">
                <Link
                  href={`/book?service=${service.id}`}
                  className="text-primary underline-offset-4 hover:underline"
                >
                  Need multiple services or an offer code? Open full booking form →
                </Link>
              </p>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

