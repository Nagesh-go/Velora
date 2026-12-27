import type { Availability, BlockedSlot, Booking } from "./types";

function toMinutes(hhmm: string) {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
}

function fromMinutes(total: number) {
  const h = Math.floor(total / 60);
  const m = total % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

export function slotsForDate(
  date: string,
  availability: Availability[],
  bookings: Booking[],
  blocked: BlockedSlot[],
) {
  const day = new Date(`${date}T12:00:00`).getDay();
  const rule = availability.find((a) => a.dayOfWeek === day);
  if (!rule?.isOpen) return [];

  const taken = new Set(
    bookings
      .filter(
        (b) =>
          b.date === date &&
          (b.status === "pending" || b.status === "confirmed"),
      )
      .map((b) => b.timeSlot),
  );

  const blockedAll = blocked.some((b) => b.date === date && !b.timeSlot);
  if (blockedAll) return [];

  const blockedTimes = new Set(
    blocked.filter((b) => b.date === date && b.timeSlot).map((b) => b.timeSlot as string),
  );

  const start = toMinutes(rule.startTime);
  const end = toMinutes(rule.endTime);
  const out: { time: string; available: boolean }[] = [];
  for (let t = start; t + rule.slotMinutes <= end; t += rule.slotMinutes) {
    const time = fromMinutes(t);
    out.push({
      time,
      available: !taken.has(time) && !blockedTimes.has(time),
    });
  }
  return out;
}
