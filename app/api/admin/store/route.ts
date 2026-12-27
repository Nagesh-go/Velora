import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/api";
import { readStore, writeStore } from "@/lib/store";
import type { StoreData } from "@/lib/types";

export async function GET() {
  const denied = await requireAdmin();
  if (denied) return denied;
  return NextResponse.json(readStore());
}

export async function PUT(req: NextRequest) {
  const denied = await requireAdmin();
  if (denied) return denied;
  const patch = (await req.json()) as Partial<StoreData>;
  const current = readStore();
  const next = { ...current, ...patch };
  writeStore(next);
  return NextResponse.json(next);
}
