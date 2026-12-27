import type { Metadata } from "next";
import { BookingForm } from "@/components/BookingForm";
import { readStore } from "@/lib/store";

export const metadata: Metadata = { title: "Book Appointment" };

export default async function BookPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string; offer?: string }>;
}) {
  const { service, offer } = await searchParams;
  const store = readStore();
  return (
    <div className="mx-auto max-w-4xl px-5 py-16">
      <p className="text-xs uppercase tracking-[0.28em] text-gold">Reserve</p>
      <h1 className="font-display mt-3 text-5xl">Book an appointment</h1>
      <p className="mt-4 text-ink/70">
        Select a look, a date, and a time. Double bookings are blocked automatically. You will
        receive a reference number instantly.
      </p>
      <BookingForm store={store} initialServiceId={service} initialOfferCode={offer} />
    </div>
  );
}
