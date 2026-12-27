import { HoursAdmin } from "@/components/admin/HoursAdmin";

export const dynamic = "force-dynamic";

export default function Page() {
  return (
    <div>
      <h1 className="font-display text-4xl">Hours & blocked dates</h1>
      <HoursAdmin />
    </div>
  );
}
