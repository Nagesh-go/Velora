"use client";

import { v4 as uuid } from "uuid";
import { useState } from "react";
import { useAdminStore } from "./useAdminStore";

const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

export function HoursAdmin() {
  const { store, save } = useAdminStore();
  const [blockDate, setBlockDate] = useState("");
  if (!store) return <p className="mt-8">Loading…</p>;

  return (
    <div className="mt-8 grid gap-8 md:grid-cols-2">
      <div className="space-y-3">
        {store.availability.map((a) => (
          <div key={a.id} className="flex flex-wrap items-center gap-3 rounded-2xl border border-nude bg-white p-4">
            <span className="w-28">{days[a.dayOfWeek]}</span>
            <label className="text-sm">
              <input
                type="checkbox"
                checked={a.isOpen}
                onChange={(e) =>
                  save({
                    availability: store.availability.map((x) => (x.id === a.id ? { ...x, isOpen: e.target.checked } : x)),
                  })
                }
              />{" "}
              Open
            </label>
            <input
              type="time"
              value={a.startTime}
              onChange={(e) =>
                save({
                  availability: store.availability.map((x) => (x.id === a.id ? { ...x, startTime: e.target.value } : x)),
                })
              }
              className="rounded-lg border border-nude px-2 py-1"
            />
            <input
              type="time"
              value={a.endTime}
              onChange={(e) =>
                save({
                  availability: store.availability.map((x) => (x.id === a.id ? { ...x, endTime: e.target.value } : x)),
                })
              }
              className="rounded-lg border border-nude px-2 py-1"
            />
          </div>
        ))}
      </div>
      <div className="rounded-3xl border border-nude bg-white p-6">
        <h2 className="font-display text-2xl">Block a date</h2>
        <div className="mt-4 flex gap-2">
          <input type="date" value={blockDate} onChange={(e) => setBlockDate(e.target.value)} className="rounded-2xl border border-nude px-3 py-2" />
          <button
            onClick={() => {
              if (!blockDate) return;
              save({ blockedSlots: [...store.blockedSlots, { id: uuid(), date: blockDate }] });
              setBlockDate("");
            }}
            className="rounded-full bg-ink px-4 text-xs uppercase tracking-[0.14em] text-ivory"
          >
            Block
          </button>
        </div>
        <ul className="mt-4 text-sm">
          {store.blockedSlots.map((b) => (
            <li key={b.id} className="flex justify-between py-1">
              {b.date} {b.timeSlot || "(all day)"}
              <button onClick={() => save({ blockedSlots: store.blockedSlots.filter((x) => x.id !== b.id) })}>Unblock</button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
