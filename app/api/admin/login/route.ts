import { NextRequest, NextResponse } from "next/server";
import { attachAdminCookie, checkPassword } from "@/lib/admin-auth";
import { jsonError } from "@/lib/api";

export async function POST(req: NextRequest) {
  const { password } = (await req.json()) as { password?: string };
  if (!checkPassword(password || "")) return jsonError("Incorrect password.", 401);
  return attachAdminCookie(NextResponse.json({ ok: true }));
}
