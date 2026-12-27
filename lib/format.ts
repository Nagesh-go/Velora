import type { Offer } from "./types";

export function inr(amount: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function durationLabel(minutes: number) {
  if (minutes < 60) return `${minutes} min`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m ? `${h} hr ${m} min` : `${h} hr`;
}

export function bookingReference() {
  const n = Math.floor(10000 + Math.random() * 90000);
  return `VL-${n}`;
}

export function whatsappLink(phone: string, text: string) {
  const digits = phone.replace(/\D/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}

export function findValidOffer(offers: Offer[], code?: string) {
  const normalized = code?.trim().toUpperCase();
  if (!normalized) return null;
  const today = new Date().toISOString().slice(0, 10);
  return (
    offers.find(
      (o) =>
        o.active &&
        o.code.trim().toUpperCase() === normalized &&
        (!o.validUntil || o.validUntil >= today),
    ) ?? null
  );
}

export function applyOffer(subtotal: number, offers: Offer[], code?: string) {
  const offer = findValidOffer(offers, code);
  if (!offer || offer.discountPercent <= 0) {
    return { offer: null, discountAmount: 0, total: subtotal };
  }
  const discountAmount = Math.round((subtotal * offer.discountPercent) / 100);
  return { offer, discountAmount, total: Math.max(0, subtotal - discountAmount) };
}
