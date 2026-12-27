import Link from "next/link";
import { redirect } from "next/navigation";
import { isAdmin, ADMIN_COOKIE } from "@/lib/admin-auth";
import { cookies } from "next/headers";

const nav = [
  { href: "/admin", label: "Overview" },
  { href: "/admin/bookings", label: "Bookings" },
  { href: "/admin/orders", label: "Orders" },
  { href: "/admin/services", label: "Services" },
  { href: "/admin/portfolio", label: "Portfolio" },
  { href: "/admin/availability", label: "Hours" },
  { href: "/admin/offers", label: "Offers" },
  { href: "/admin/reviews", label: "Reviews" },
  { href: "/admin/customers", label: "Customers" },
  { href: "/admin/settings", label: "Settings" },
];

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  if (!(await isAdmin())) redirect("/admin/login");
  return (
    <>
      <header className="border-b border-nude bg-blush/50">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-3 px-5 py-4">
          <Link href="/admin" className="font-display text-2xl tracking-[0.18em]">
            VELORA
          </Link>
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="text-[11px] uppercase tracking-[0.14em] text-ink/70">
              {n.label}
            </Link>
          ))}
          <form
            action={async () => {
              "use server";
              (await cookies()).delete(ADMIN_COOKIE);
              redirect("/admin/login");
            }}
            className="ml-auto"
          >
            <button className="text-[11px] uppercase tracking-[0.14em] text-ink/40">Log out</button>
          </form>
          <Link href="/" className="text-[11px] uppercase tracking-[0.14em] text-gold">
            View site
          </Link>
        </div>
      </header>
      <div className="mx-auto max-w-7xl px-5 py-10">{children}</div>
    </>
  );
}
