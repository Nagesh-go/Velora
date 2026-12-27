import type { Metadata } from "next";
import { OrderBuilder } from "@/components/OrderBuilder";
import { readStore } from "@/lib/store";

export const metadata: Metadata = { title: "Orders" };

export default async function OrdersPage({
  searchParams,
}: {
  searchParams: Promise<{ offer?: string; service?: string }>;
}) {
  const { offer, service } = await searchParams;
  const store = readStore();
  return (
    <div className="mx-auto max-w-5xl px-5 py-16">
      <p className="text-xs uppercase tracking-[0.28em] text-gold">Order desk</p>
      <h1 className="font-display mt-3 text-5xl">Compose a service order</h1>
      <p className="mt-4 text-ink/70">
        Add multiple looks, pay an advance or the full amount. Razorpay is used when keys are
        configured; otherwise a secure demo checkout confirms the order.
      </p>
      <OrderBuilder
        services={store.services}
        categories={store.categories}
        offers={store.offers}
        advancePercent={store.settings.advancePercent}
        razorpayKey={process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID}
        initialOfferCode={offer}
        initialServiceId={service}
      />
    </div>
  );
}
