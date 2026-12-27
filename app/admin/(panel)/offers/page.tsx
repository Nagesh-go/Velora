import { OffersAdmin } from "@/components/admin/OffersAdmin";

export const dynamic = "force-dynamic";

export default function Page() {
  return (
    <div>
      <h1 className="font-display text-4xl">Discounts & offers</h1>
      <OffersAdmin />
    </div>
  );
}
