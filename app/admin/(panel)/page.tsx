import { readStore } from "@/lib/store";
import { inr } from "@/lib/format";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default function AdminHome() {
  const { bookings, orders, reviews } = readStore();
  const upcoming = bookings.filter(
    (b) => (b.status === "pending" || b.status === "confirmed") && b.date >= new Date().toISOString().slice(0, 10),
  );
  const completed = bookings.filter((b) => b.status === "completed");
  const revenue = [
    ...orders.filter((o) => o.paymentStatus === "paid").map((o) => o.payable),
    ...bookings.filter((b) => b.status === "completed").map((b) => b.totalPrice),
  ].reduce((a, b) => a + b, 0);

  const cards = [
    { label: "Total bookings", value: String(bookings.length), href: "/admin/bookings" },
    { label: "Upcoming", value: String(upcoming.length), href: "/admin/bookings" },
    { label: "Completed", value: String(completed.length), href: "/admin/bookings" },
    { label: "Revenue (paid/completed)", value: inr(revenue), href: "/admin/orders" },
    { label: "Open orders", value: String(orders.filter((o) => o.paymentStatus === "pending").length), href: "/admin/orders" },
    { label: "Reviews pending", value: String(reviews.filter((r) => !r.approved).length), href: "/admin/reviews" },
  ];

  return (
    <div>
      <h1 className="font-display text-4xl">Studio overview</h1>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((c) => (
          <Link key={c.label} href={c.href} className="rounded-3xl border border-nude bg-white p-6">
            <p className="text-xs uppercase tracking-[0.16em] text-gold">{c.label}</p>
            <p className="mt-3 font-display text-4xl">{c.value}</p>
          </Link>
        ))}
      </div>
      <h2 className="font-display mt-12 text-3xl">Upcoming appointments</h2>
      <div className="mt-4 overflow-x-auto rounded-3xl border border-nude bg-white">
        <table className="w-full text-sm">
          <thead className="bg-blush/60 text-left text-xs uppercase tracking-[0.14em]">
            <tr>
              <th className="p-4">Ref</th>
              <th className="p-4">Client</th>
              <th className="p-4">When</th>
              <th className="p-4">Status</th>
            </tr>
          </thead>
          <tbody>
            {upcoming.slice(0, 8).map((b) => (
              <tr key={b.id} className="border-t border-nude">
                <td className="p-4">{b.reference}</td>
                <td className="p-4">{b.customerName}</td>
                <td className="p-4">
                  {b.date} · {b.timeSlot}
                </td>
                <td className="p-4 capitalize">{b.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
