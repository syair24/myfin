import { NextResponse } from "next/server";
import { destroySession } from "@/lib/session";
import { sameOrigin } from "@/lib/security";

export async function POST(req) {
  if (!sameOrigin(req)) {
    return NextResponse.json(
      { message: "Permintaan tidak valid." },
      { status: 403 },
    );
  }
  await destroySession();
  return NextResponse.json({ ok: true });
}
