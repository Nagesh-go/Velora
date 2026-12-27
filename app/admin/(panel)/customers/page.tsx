import { readStore } from "@/lib/store";

export const dynamic = "force-dynamic";

export default function Page() {
  const { bookings, orders } = readStore();
  const map = new Map<string, { name: string; phone: string; email: string; visits: number }>();
  for (const b of bookings) {
    const key = b.email.toLowerCase();
    const cur = map.get(key) || { name: b.customerName, phone: b.phone, email: b.email, visits: 0 };
    cur.visits += 1;
    map.set(key, cur);
  }
  for (const o of orders) {
    const key = o.email.toLowerCase();
    const cur = map.get(key) || { name: o.customerName, phone: o.phone, email: o.email, visits: 0 };
    cur.visits += 1;
    map.set(key, cur);
  }
  const customers = [...map.values()];

  return (
    <div>
      <h1 className="font-display text-4xl">Customers</h1>
      <div className="mt-8 overflow-x-auto rounded-3xl border border-nude bg-white">
        <table className="w-full text-sm">
          <thead className="bg-blush/60 text-left text-xs uppercase tracking-[0.14em]">
            <tr>
              <th className="p-4">Name</th>
              <th className="p-4">Phone</th>
              <th className="p-4">Email</th>
              <th className="p-4">Records</th>
            </tr>
          </thead>
          <tbody>
            {customers.map((c) => (
              <tr key={c.email} className="border-t border-nude">
                <td className="p-4">{c.name}</td>
                <td className="p-4">{c.phone}</td>
                <td className="p-4">{c.email}</td>
                <td className="p-4">{c.visits}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
