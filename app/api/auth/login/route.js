import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { createSession } from "@/lib/session";
import { sameOrigin, getIp } from "@/lib/security";
import { rateLimit } from "@/lib/rate-limit";
import { normalizeEmail } from "@/lib/validation";

const MAX_FAILED = 5;
const LOCK_MS = 15 * 60 * 1000;
const GENERIC = "Email atau kata sandi salah.";
const DUMMY_HASH = bcrypt.hashSync("dummy-password-for-timing", 12);

const fail = (message, status, headers) =>
  NextResponse.json({ message }, { status, headers });

export async function POST(req) {
  if (!sameOrigin(req)) return fail("Permintaan tidak valid.", 403);

  const ip = getIp(req);
  const rl = rateLimit(`login:${ip}`, 20, 15 * 60 * 1000);
  if (!rl.ok) {
    return fail("Terlalu banyak percobaan. Coba lagi nanti.", 429, {
      "Retry-After": String(rl.retryAfter),
    });
  }

  const body = await req.json().catch(() => null);
  const email = normalizeEmail(body?.email);
  const password = typeof body?.password === "string" ? body.password : "";
  const remember = body?.remember === true;

  if (!email || !password || Buffer.byteLength(password, "utf8") > 72) {
    return fail(GENERIC, 401);
  }

  const user = await prisma.user.findUnique({ where: { email } });

  if (user?.lockedUntil && user.lockedUntil > new Date()) {
    return fail(
      "Terlalu banyak percobaan. Coba lagi beberapa menit lagi.",
      429,
    );
  }

  // Selalu jalankan compare supaya waktu respons sama, user ada atau tidak
  const valid = await bcrypt.compare(
    password,
    user?.passwordHash ?? DUMMY_HASH,
  );

  if (!user || !valid) {
    if (user) {
      const updated = await prisma.user.update({
        where: { id: user.id },
        data: { failedLogins: { increment: 1 } },
        select: { failedLogins: true },
      });
      if (updated.failedLogins >= MAX_FAILED) {
        await prisma.user.update({
          where: { id: user.id },
          data: {
            failedLogins: 0,
            lockedUntil: new Date(Date.now() + LOCK_MS),
          },
        });
      }
    }
    return fail(GENERIC, 401);
  }

  await prisma.user.update({
    where: { id: user.id },
    data: { failedLogins: 0, lockedUntil: null },
  });
  await prisma.session.deleteMany({
    where: { userId: user.id, expiresAt: { lt: new Date() } },
  });

  await createSession(user.id, {
    remember,
    ip,
    userAgent: req.headers.get("user-agent"),
  });

  return NextResponse.json({ ok: true });
}
