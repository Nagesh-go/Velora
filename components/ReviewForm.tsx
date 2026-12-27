"use client";

import { useState } from "react";

export function ReviewForm() {
  const [name, setName] = useState("");
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [msg, setMsg] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/reviews", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, rating, comment }),
    });
    const data = await res.json();
    setMsg(res.ok ? "Thank you. Your review awaits studio approval." : data.error);
    if (res.ok) {
      setName("");
      setComment("");
    }
  }

  return (
    <form onSubmit={submit} className="mt-16 rounded-3xl border border-nude bg-white p-8">
      <h2 className="font-display text-3xl">Leave a note</h2>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <input
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name"
          className="rounded-2xl border border-nude px-4 py-3 outline-none focus:border-gold"
        />
        <div className="flex items-center gap-2 rounded-2xl border border-nude px-4 py-2">
          <span className="text-xs uppercase tracking-[0.14em] text-ink/50">Rating</span>
          <div className="ml-auto flex gap-1" role="radiogroup" aria-label="Rating">
            {[1, 2, 3, 4, 5].map((n) => (
              <button
                key={n}
                type="button"
                aria-label={`${n} stars`}
                onClick={() => setRating(n)}
                className={`text-2xl transition ${
                  n <= rating ? "text-gold" : "text-nude hover:text-gold/50"
                }`}
              >
                ★
              </button>
            ))}
          </div>
        </div>
      </div>
      <textarea
        required
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        className="mt-4 min-h-28 w-full rounded-2xl border border-nude px-4 py-3"
        placeholder="How did the look feel?"
      />
      <button className="mt-4 rounded-full bg-ink px-6 py-3 text-xs uppercase tracking-[0.18em] text-ivory">
        Submit review
      </button>
      {msg && <p className="mt-3 text-sm text-gold">{msg}</p>}
    </form>
  );
}
