import { NextRequest, NextResponse } from "next/server";
import { mkdir, writeFile } from "fs/promises";
import path from "path";
import { v4 as uuid } from "uuid";
import { jsonError, requireAdmin } from "@/lib/api";

export async function POST(req: NextRequest) {
  const denied = await requireAdmin();
  if (denied) return denied;
  const form = await req.formData();
  const file = form.get("file");
  if (!(file instanceof File)) return jsonError("No file uploaded.");
  if (!file.type.startsWith("image/")) return jsonError("Images only.");
  if (file.size > 8 * 1024 * 1024) return jsonError("Max 8MB.");

  const ext = file.name.split(".").pop()?.toLowerCase() || "jpg";
  const name = `${uuid()}.${ext}`;
  const dir = path.join(process.cwd(), "public", "uploads");
  await mkdir(dir, { recursive: true });
  const bytes = Buffer.from(await file.arrayBuffer());
  await writeFile(path.join(dir, name), bytes);
  return NextResponse.json({ url: `/uploads/${name}` });
}
