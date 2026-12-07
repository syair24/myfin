import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { sameOrigin, getIp } from "@/lib/security";
import { rateLimit } from "@/lib/rate-limit";
import {
  normalizeEmail,
  normalizeName,
  validatePassword,
} from "@/lib/validation";

const fail = (message, status, headers) =>
  NextResponse.json({ message }, { status, headers });

export async function POST(req) {
  if (!sameOrigin(req)) return fail("Permintaan tidak valid.", 403);

  const rl = rateLimit(`register:${getIp(req)}`, 5, 60 * 60 * 1000);
  if (!rl.ok) {
    return fail("Terlalu banyak percobaan. Coba lagi nanti.", 429, {
      "Retry-After": String(rl.retryAfter),
    });
  }

  const body = await req.json().catch(() => null);
  const name = normalizeName(body?.name);
  const email = normalizeEmail(body?.email);
  const password = body?.password;

  if (!name) return fail("Nama lengkap tidak valid.", 400);
  if (!email) return fail("Format email belum benar.", 400);
  const pwError = validatePassword(password);
  if (pwError) return fail(pwError, 400);

  const passwordHash = await bcrypt.hash(password, 12);

  try {
    await prisma.user.create({ data: { name, email, passwordHash } });
  } catch (err) {
    if (err?.code === "P2002") return fail("Email sudah terdaftar.", 409);
    console.error("register error:", err);
    return fail("Gagal membuat akun. Coba lagi.", 500);
  }

  return NextResponse.json({ ok: true }, { status: 201 });
}
