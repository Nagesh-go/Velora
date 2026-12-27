import { SettingsAdmin } from "@/components/admin/SettingsAdmin";

export const dynamic = "force-dynamic";

export default function Page() {
  return (
    <div>
      <h1 className="font-display text-4xl">Studio settings</h1>
      <SettingsAdmin />
    </div>
  );
}
