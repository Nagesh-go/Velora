import { BookingsAdmin } from "@/components/admin/BookingsAdmin";

export const dynamic = "force-dynamic";

export default function Page() {
  return (
    <div>
      <h1 className="font-display text-4xl">Bookings</h1>
      <BookingsAdmin />
    </div>
  );
}
