import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { createHmac } from "crypto";

export const ADMIN_COOKIE = "velora_admin";

function secret() {
  return process.env.ADMIN_SESSION_SECRET || "velora-dev-secret-change-me";
}

export function adminToken() {
  return createHmac("sha256", secret()).update("admin").digest("hex");
}

export async function isAdmin() {
  const jar = await cookies();
  return jar.get(ADMIN_COOKIE)?.value === adminToken();
}

export function attachAdminCookie(res: NextResponse) {
  res.cookies.set(ADMIN_COOKIE, adminToken(), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 14,
  });
  return res;
}

export function checkPassword(password: string) {
  const expected = process.env.ADMIN_PASSWORD || "velora-admin";
  return password === expected;
}
