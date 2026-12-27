import { NextRequest, NextResponse } from "next/server";
import { verifyRazorpaySignature } from "@/lib/razorpay";
import { jsonError } from "@/lib/api";
import { updateStore } from "@/lib/store";

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { razorpay_order_id, razorpay_payment_id, razorpay_signature, orderId } = body as {
    razorpay_order_id?: string;
    razorpay_payment_id?: string;
    razorpay_signature?: string;
    orderId?: string;
  };
  if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature || !orderId) {
    return jsonError("Missing payment fields.");
  }
  const ok = verifyRazorpaySignature(razorpay_order_id, razorpay_payment_id, razorpay_signature);
  if (!ok) return jsonError("Invalid payment signature.", 400);

  updateStore((store) => ({
    ...store,
    orders: store.orders.map((o) =>
      o.id === orderId
        ? {
            ...o,
            paymentStatus: "paid",
            razorpayOrderId: razorpay_order_id,
            razorpayPaymentId: razorpay_payment_id,
          }
        : o,
    ),
  }));
  return NextResponse.json({ ok: true });
}
