import { ServicesAdmin } from "@/components/admin/ServicesAdmin";

export const dynamic = "force-dynamic";

export default function Page() {
  return (
    <div>
      <h1 className="font-display text-4xl">Services & categories</h1>
      <p className="mt-2 text-sm text-ink/60">Add, edit, price and photograph every look. Changes appear on the public site immediately.</p>
      <ServicesAdmin />
    </div>
  );
}
