"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLoginPage() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    if (!res.ok) {
      setError("Incorrect password.");
      return;
    }
    router.push("/admin");
    router.refresh();
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-ivory px-5">
      <form onSubmit={submit} className="w-full max-w-sm rounded-3xl border border-nude bg-white p-8">
        <p className="font-display text-center text-4xl tracking-[0.2em]">VELORA</p>
        <p className="mt-2 text-center text-xs uppercase tracking-[0.2em] text-gold">Artist studio</p>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Admin password"
          className="mt-8 w-full rounded-2xl border border-nude px-4 py-3"
        />
        <button className="mt-4 w-full rounded-full bg-ink py-3 text-xs uppercase tracking-[0.18em] text-ivory">
          Enter
        </button>
        {error && <p className="mt-3 text-center text-sm text-red-700">{error}</p>}
        <p className="mt-6 text-center text-xs text-ink/40">Default: velora-admin</p>
      </form>
    </div>
  );
}
