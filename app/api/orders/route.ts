import { NextRequest, NextResponse } from "next/server";
import { v4 as uuid } from "uuid";
import { jsonError, requireAdmin } from "@/lib/api";
import { isAdmin } from "@/lib/admin-auth";
import { applyOffer, bookingReference } from "@/lib/format";
import { readStore, updateStore } from "@/lib/store";
import type { OrderItem, PaymentStatus, PaymentType } from "@/lib/types";

export async function GET() {
  if (!(await isAdmin())) return jsonError("Unauthorized", 401);
  return NextResponse.json({ orders: readStore().orders });
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { customerName, phone, email, items, paymentType, offerCode } = body as {
    customerName?: string;
    phone?: string;
    email?: string;
    items?: OrderItem[];
    paymentType?: PaymentType;
    offerCode?: string;
  };

  if (!customerName?.trim() || !phone?.trim() || !email?.trim()) {
    return jsonError("Name, phone and email are required.");
  }
  if (!items?.length) return jsonError("Add at least one service.");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return jsonError("Enter a valid email.");
  if (!/^[0-9+\-\s]{8,}$/.test(phone)) return jsonError("Enter a valid phone number.");

  const store = readStore();
  const normalized: OrderItem[] = [];
  for (const item of items) {
    const service = store.services.find((s) => s.id === item.serviceId);
    if (!service) return jsonError("Unknown service selected.");
    normalized.push({
      serviceId: service.id,
      name: service.name,
      price: service.price,
      quantity: Math.max(1, Number(item.quantity) || 1),
    });
  }

  const subtotal = normalized.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const { offer, discountAmount, total } = applyOffer(subtotal, store.offers, offerCode);
  if (offerCode?.trim() && !offer) {
    return jsonError("Offer code is invalid or expired.");
  }
  const type: PaymentType = paymentType === "full" ? "full" : "advance";
  const payable =
    type === "full" ? total : Math.round((total * store.settings.advancePercent) / 100);

  const order = {
    id: uuid(),
    reference: bookingReference().replace("VL", "VO"),
    customerName: customerName.trim(),
    phone: phone.trim(),
    email: email.trim(),
    items: normalized,
    total,
    payable,
    ...(offer ? { offerCode: offer.code, discountAmount } : {}),
    paymentType: type,
    paymentStatus: "pending" as PaymentStatus,
    createdAt: new Date().toISOString(),
  };

  const keyId = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;
  const keySecret = process.env.RAZORPAY_KEY_SECRET;

  if (!keyId || !keySecret) {
    const paid = { ...order, paymentStatus: "paid" as PaymentStatus };
    updateStore((s) => ({ ...s, orders: [paid, ...s.orders] }));
    return NextResponse.json({ order: paid, demo: true });
  }

  const rzpRes = await fetch("https://api.razorpay.com/v1/orders", {
    method: "POST",
    headers: {
      Authorization: `Basic ${Buffer.from(`${keyId}:${keySecret}`).toString("base64")}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      amount: payable * 100,
      currency: "INR",
      receipt: order.reference,
    }),
  });
  const razorpay = await rzpRes.json();
  if (!rzpRes.ok) return jsonError(razorpay.error?.description || "Razorpay order failed.", 502);

  const withRzp = { ...order, razorpayOrderId: razorpay.id as string };
  updateStore((s) => ({ ...s, orders: [withRzp, ...s.orders] }));
  return NextResponse.json({ order: withRzp, razorpay });
}

export async function PATCH(req: NextRequest) {
  const denied = await requireAdmin();
  if (denied) return denied;
  const { id, paymentStatus } = (await req.json()) as { id?: string; paymentStatus?: PaymentStatus };
  if (!id) return jsonError("Missing order id.");
  const next = updateStore((store) => ({
    ...store,
    orders: store.orders.map((o) => (o.id === id ? { ...o, paymentStatus: paymentStatus ?? o.paymentStatus } : o)),
  }));
  return NextResponse.json({ order: next.orders.find((o) => o.id === id) });
}

