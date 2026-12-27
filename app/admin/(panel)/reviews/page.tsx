import { ReviewsAdmin } from "@/components/admin/ReviewsAdmin";

export const dynamic = "force-dynamic";

export default function Page() {
  return (
    <div>
      <h1 className="font-display text-4xl">Reviews</h1>
      <ReviewsAdmin />
    </div>
  );
}
