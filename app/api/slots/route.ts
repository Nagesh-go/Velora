import { NextRequest, NextResponse } from "next/server";
import { slotsForDate } from "@/lib/slots";
import { readStore } from "@/lib/store";

export async function GET(req: NextRequest) {
  const date = req.nextUrl.searchParams.get("date");
  if (!date) return NextResponse.json({ error: "Date required" }, { status: 400 });
  const store = readStore();
  const slots = slotsForDate(date, store.availability, store.bookings, store.blockedSlots);
  return NextResponse.json({ slots });
}
