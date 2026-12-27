import { NextRequest, NextResponse } from "next/server";
import { v4 as uuid } from "uuid";
import { jsonError, requireAdmin } from "@/lib/api";
import { isAdmin } from "@/lib/admin-auth";
import { applyOffer, bookingReference } from "@/lib/format";
import { slotsForDate } from "@/lib/slots";
import { readStore, updateStore } from "@/lib/store";
import type { BookingStatus } from "@/lib/types";

export async function GET() {
  if (!(await isAdmin())) return jsonError("Unauthorized", 401);
  return NextResponse.json({ bookings: readStore().bookings });
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { customerName, phone, email, serviceIds, date, timeSlot, specialRequests, offerCode } = body as {
    customerName?: string;
    phone?: string;
    email?: string;
    serviceIds?: string[];
    date?: string;
    timeSlot?: string;
    specialRequests?: string;
    offerCode?: string;
  };

  if (!customerName?.trim() || !phone?.trim() || !email?.trim()) {
    return jsonError("Name, phone and email are required.");
  }
  if (!serviceIds?.length || !date || !timeSlot) {
    return jsonError("Select at least one service, a date and a time.");
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return jsonError("Enter a valid email.");
  if (!/^[0-9+\-\s]{8,}$/.test(phone)) return jsonError("Enter a valid phone number.");

  const store = readStore();
  const services = store.services.filter((s) => serviceIds.includes(s.id));
  if (services.length !== serviceIds.length) return jsonError("Unknown service selected.");

  const slot = slotsForDate(date, store.availability, store.bookings, store.blockedSlots).find(
    (s) => s.time === timeSlot,
  );
  if (!slot?.available) return jsonError("That time is no longer available.");

  const subtotal = services.reduce((sum, s) => sum + s.price, 0);
  const { offer, discountAmount, total } = applyOffer(subtotal, store.offers, offerCode);
  if (offerCode?.trim() && !offer) {
    return jsonError("Offer code is invalid or expired.");
  }

  const booking = {
    id: uuid(),
    reference: bookingReference(),
    customerName: customerName.trim(),
    phone: phone.trim(),
    email: email.trim(),
    serviceIds,
    date,
    timeSlot,
    status: "pending" as BookingStatus,
    specialRequests: specialRequests?.trim() || "",
    totalPrice: total,
    ...(offer ? { offerCode: offer.code, discountAmount } : {}),
    createdAt: new Date().toISOString(),
  };

  updateStore((s) => ({ ...s, bookings: [booking, ...s.bookings] }));
  return NextResponse.json({ booking });
}

export async function PATCH(req: NextRequest) {
  const denied = await requireAdmin();
  if (denied) return denied;
  const body = await req.json();
  const { id, status, date, timeSlot } = body as {
    id?: string;
    status?: BookingStatus;
    date?: string;
    timeSlot?: string;
  };
  if (!id) return jsonError("Missing booking id.");

  let error: string | null = null;
  const next = updateStore((store) => {
    const bookings = store.bookings.map((b) => {
      if (b.id !== id) return b;
      const updated = {
        ...b,
        status: status ?? b.status,
        date: date ?? b.date,
        timeSlot: timeSlot ?? b.timeSlot,
      };
      if (date || timeSlot) {
        const others = store.bookings.filter((x) => x.id !== id);
        const slot = slotsForDate(
          updated.date,
          store.availability,
          others,
          store.blockedSlots,
        ).find((s) => s.time === updated.timeSlot);
        if (!slot?.available && updated.status !== "cancelled") {
          error = "Cannot reschedule into an unavailable slot.";
          return b;
        }
      }
      return updated;
    });
    return { ...store, bookings };
  });

  if (error) return jsonError(error);
  return NextResponse.json({ booking: next.bookings.find((b) => b.id === id) });
}
