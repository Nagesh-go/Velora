import { OrdersAdmin } from "@/components/admin/OrdersAdmin";

export const dynamic = "force-dynamic";

export default function Page() {
  return (
    <div>
      <h1 className="font-display text-4xl">Orders & payments</h1>
      <OrdersAdmin />
    </div>
  );
}
