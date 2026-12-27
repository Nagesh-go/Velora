import { NextRequest, NextResponse } from "next/server";
import { v4 as uuid } from "uuid";
import { jsonError } from "@/lib/api";
import { updateStore } from "@/lib/store";

export async function POST(req: NextRequest) {
  const { name, rating, comment } = (await req.json()) as {
    name?: string;
    rating?: number;
    comment?: string;
  };
  if (!name?.trim() || !comment?.trim()) return jsonError("Name and comment are required.");
  const stars = Math.min(5, Math.max(1, Number(rating) || 5));
  const review = {
    id: uuid(),
    name: name.trim(),
    rating: stars,
    comment: comment.trim(),
    approved: false,
    createdAt: new Date().toISOString(),
  };
  updateStore((s) => ({ ...s, reviews: [review, ...s.reviews] }));
  return NextResponse.json({ review });
}
