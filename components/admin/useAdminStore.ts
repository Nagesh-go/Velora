"use client";

import { useCallback, useEffect, useState } from "react";
import type { StoreData } from "@/lib/types";

export function useAdminStore() {
  const [store, setStore] = useState<StoreData | null>(null);
  const [saving, setSaving] = useState(false);

  const refresh = useCallback(async () => {
    const res = await fetch("/api/admin/store");
    if (res.ok) setStore(await res.json());
  }, []);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/admin/store")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!cancelled && data) setStore(data);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  async function save(patch: Partial<StoreData>) {
    if (!store) return;
    setSaving(true);
    const next = { ...store, ...patch };
    const res = await fetch("/api/admin/store", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(next),
    });
    const data = await res.json();
    setStore(data);
    setSaving(false);
  }

  return { store, setStore, save, saving, refresh };
}

export async function uploadImage(file: File) {
  const form = new FormData();
  form.append("file", file);
  const res = await fetch("/api/admin/upload", { method: "POST", body: form });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error);
  return data.url as string;
}
