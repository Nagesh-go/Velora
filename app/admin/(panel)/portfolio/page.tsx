import { PortfolioAdmin } from "@/components/admin/PortfolioAdmin";

export const dynamic = "force-dynamic";

export default function Page() {
  return (
    <div>
      <h1 className="font-display text-4xl">Portfolio photographs</h1>
      <PortfolioAdmin />
    </div>
  );
}
