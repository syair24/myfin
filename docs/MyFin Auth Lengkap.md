# myfin: Auth Aman (Register, Login, Logout, Data per User)

Stack: Next.js (JS + JSX) · PostgreSQL · Prisma 7 · DBeaver

---

## 1. Konsep singkat

- Setiap user punya **UUID** acak sebagai id.
- Password disimpan sebagai **hash bcrypt**, tidak pernah polos.
- Login memberi **token acak** lewat cookie. Di database hanya disimpan **hash token** (tabel `Session`).
- Semua data (misal transaksi) punya kolom `userId`. Query **selalu** difilter `userId` dari sesi, tidak pernah dari input user.

## 2. Jalur

### Register

```
/register → RegisterForm → POST /api/auth/register
  cek origin → rate limit → validasi → hash password → simpan User → 201 → /login
```

### Login

```
/login → LoginForm → POST /api/auth/login
  cek origin → rate limit → cari user → cek kunci akun → cocokkan password
  → buat Session di DB + set cookie → 200 → /dashboard
```

### Halaman terlindungi

```
/dashboard → requireUser()
  baca cookie → hash → cari di tabel Session → valid? tampil : redirect /login
```

### Logout

```
Tombol Keluar → POST /api/auth/logout → hapus Session di DB + hapus cookie → /login
```

### Data per user

```
GET/POST /api/transactions → getCurrentUser() → query where userId = user.id
```

## 3. Struktur file

```
app/
├── register/page.jsx
├── login/page.jsx
├── dashboard/page.jsx
└── api/
    ├── auth/
    │   ├── register/route.js
    │   ├── login/route.js
    │   └── logout/route.js
    └── transactions/route.js

components/auth/
├── LogoutButton.jsx
├── register/  (Register, RegisterAside, RegisterPanel, RegisterForm)
└── login/     (Login, LoginAside, LoginPanel, LoginForm)

lib/
├── prisma.js        → koneksi database
├── validation.js    → validasi input
├── security.js      → anti CSRF & ambil IP
├── rate-limit.js    → batasi percobaan
└── session.js       → buat/cek/hapus sesi

prisma/schema.prisma
next.config.mjs
.env
```

## 4. Setup

```bash
npm install prisma@7 --save-dev
npm install @prisma/client@7 @prisma/adapter-pg@7 pg dotenv bcryptjs
npx prisma init --datasource-provider postgresql --output ../generated/prisma
```

Buat database `myfin` di DBeaver (klik kanan **Databases** → **Create New Database**).

`.env`:

```env
DATABASE_URL="postgresql://postgres:PASSWORD_KAMU@localhost:5432/myfin?schema=public"
```

Tambahkan ke `.gitignore`: `.env` dan `generated/prisma/`.

Setelah `schema.prisma` diisi:

```bash
npx prisma migrate dev --name init
```

---

## 5. Kode

### `prisma/schema.prisma`

```prisma
generator client {
  provider = "prisma-client"
  output   = "../generated/prisma"
}

datasource db {
  provider = "postgresql"
}

// Akun pengguna
model User {
  id           String        @id @default(uuid()) @db.Uuid // ID acak UUID
  name         String
  email        String        @unique                       // satu email = satu akun
  passwordHash String                                      // hash bcrypt, bukan password asli
  failedLogins Int           @default(0)                   // hitung gagal login
  lockedUntil  DateTime?                                   // akun terkunci sampai waktu ini
  createdAt    DateTime      @default(now())
  updatedAt    DateTime      @updatedAt
  sessions     Session[]
  transactions Transaction[]
}

// Sesi login (satu baris = satu perangkat yang sedang login)
model Session {
  id        String   @id @default(uuid()) @db.Uuid
  userId    String   @db.Uuid
  user      User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  tokenHash String   @unique                               // hash token, bukan token asli
  expiresAt DateTime
  ip        String?
  userAgent String?
  createdAt DateTime @default(now())

  @@index([userId])
  @@index([expiresAt])
}

// Contoh data milik user (bebas diubah)
model Transaction {
  id        String   @id @default(uuid()) @db.Uuid
  userId    String   @db.Uuid                              // pemilik data
  user      User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  type      String                                         // "income" | "expense"
  amount    Decimal  @db.Decimal(14, 2)
  category  String
  note      String?
  date      DateTime @default(now())
  createdAt DateTime @default(now())

  @@index([userId])
}
```

### `lib/prisma.js`

```js
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma/client";

const globalForPrisma = globalThis;
const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });

// Satu instance saja agar koneksi tidak menumpuk saat development
export const prisma = globalForPrisma.prisma ?? new PrismaClient({ adapter });

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;
```

### `lib/validation.js`

```js
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Email dirapikan (huruf kecil); "" kalau tidak valid
export function normalizeEmail(v) {
  if (typeof v !== "string") return "";
  const e = v.trim().toLowerCase();
  return e.length <= 254 && EMAIL_RE.test(e) ? e : "";
}

// Nama dirapikan dan dibatasi panjangnya
export function normalizeName(v) {
  if (typeof v !== "string") return "";
  const n = v.trim().replace(/\s+/g, " ");
  return n.length >= 1 && n.length <= 100 ? n : "";
}

// Return pesan error, atau null kalau valid
export function validatePassword(p) {
  if (typeof p !== "string") return "Kata sandi tidak valid.";
  if (p.length < 8) return "Kata sandi minimal 8 karakter.";
  // bcrypt hanya membaca 72 byte pertama
  if (Buffer.byteLength(p, "utf8") > 72)
    return "Kata sandi terlalu panjang (maksimal 72 byte).";
  return null;
}
```

### `lib/security.js`

```js
// Pastikan request datang dari situs kita sendiri (anti CSRF)
export function sameOrigin(req) {
  const origin = req.headers.get("origin");
  if (!origin) return false;
  const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

// Ambil IP pengguna (untuk rate limit dan catatan sesi)
export function getIp(req) {
  const xff = req.headers.get("x-forwarded-for");
  return xff ? xff.split(",")[0].trim() : "unknown";
}
```

### `lib/rate-limit.js`

```js
// Disimpan di memori server (cukup untuk satu server)
const buckets = new Map();

// Batasi jumlah percobaan per kunci dalam rentang waktu
export function rateLimit(key, limit, windowMs) {
  const now = Date.now();

  // Bersihkan data lama agar memori tidak membengkak
  if (buckets.size > 10000) {
    for (const [k, b] of buckets) if (b.reset < now) buckets.delete(k);
  }

  const b = buckets.get(key);
  if (!b || b.reset < now) {
    buckets.set(key, { count: 1, reset: now + windowMs });
    return { ok: true, retryAfter: 0 };
  }
  b.count += 1;
  return {
    ok: b.count <= limit,
    retryAfter: Math.ceil((b.reset - now) / 1000),
  };
}
```

### `lib/session.js`

```js
import crypto from "node:crypto";
import { cache } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { prisma } from "./prisma";

const COOKIE = "session";
const sha256 = (t) => crypto.createHash("sha256").update(t).digest("hex");

// Dipanggil saat login berhasil: buat token, simpan hash-nya, kirim token lewat cookie
export async function createSession(userId, { remember, ip, userAgent }) {
  const token = crypto.randomBytes(32).toString("base64url");
  const maxAgeSec = remember ? 60 * 60 * 24 * 30 : 60 * 60 * 24; // 30 hari / 1 hari

  await prisma.session.create({
    data: {
      userId,
      tokenHash: sha256(token),
      expiresAt: new Date(Date.now() + maxAgeSec * 1000),
      ip: ip ?? null,
      userAgent: userAgent ? userAgent.slice(0, 255) : null,
    },
  });

  (await cookies()).set(COOKIE, token, {
    httpOnly: true, // tidak bisa dibaca JavaScript
    secure: process.env.NODE_ENV === "production", // hanya lewat HTTPS di production
    sameSite: "lax",
    path: "/",
    ...(remember ? { maxAge: maxAgeSec } : {}), // tanpa "ingat saya" = hilang saat browser ditutup
  });
}

// Ambil user yang sedang login (null kalau tidak ada / sesi kedaluwarsa)
export const getCurrentUser = cache(async () => {
  const token = (await cookies()).get(COOKIE)?.value;
  if (!token) return null;

  const session = await prisma.session.findUnique({
    where: { tokenHash: sha256(token) },
    include: { user: { select: { id: true, name: true, email: true } } },
  });
  if (!session) return null;

  // Sesi kedaluwarsa dihapus
  if (session.expiresAt < new Date()) {
    await prisma.session.delete({ where: { id: session.id } }).catch(() => {});
    return null;
  }
  return session.user;
});

// Untuk halaman yang wajib login
export async function requireUser() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  return user;
}

// Logout: hapus sesi di database dan cookie
export async function destroySession() {
  const jar = await cookies();
  const token = jar.get(COOKIE)?.value;
  if (token) {
    await prisma.session.deleteMany({ where: { tokenHash: sha256(token) } });
  }
  jar.delete(COOKIE);
}
```

### `app/api/auth/register/route.js`

```js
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

// Balasan error seragam: { message }
const fail = (message, status, headers) =>
  NextResponse.json({ message }, { status, headers });

export async function POST(req) {
  // 1. Tolak request dari situs lain
  if (!sameOrigin(req)) return fail("Permintaan tidak valid.", 403);

  // 2. Maksimal 5 pendaftaran per IP per jam
  const rl = rateLimit(`register:${getIp(req)}`, 5, 60 * 60 * 1000);
  if (!rl.ok) {
    return fail("Terlalu banyak percobaan. Coba lagi nanti.", 429, {
      "Retry-After": String(rl.retryAfter),
    });
  }

  // 3. Validasi ulang di server (jangan hanya percaya frontend)
  const body = await req.json().catch(() => null);
  const name = normalizeName(body?.name);
  const email = normalizeEmail(body?.email);
  const password = body?.password;

  if (!name) return fail("Nama lengkap tidak valid.", 400);
  if (!email) return fail("Format email belum benar.", 400);
  const pwError = validatePassword(password);
  if (pwError) return fail(pwError, 400);

  // 4. Hash password sebelum disimpan
  const passwordHash = await bcrypt.hash(password, 12);

  // 5. Simpan; email ganda ditangkap oleh unique constraint (kode P2002)
  try {
    await prisma.user.create({ data: { name, email, passwordHash } });
  } catch (err) {
    if (err?.code === "P2002") return fail("Email sudah terdaftar.", 409);
    console.error("register error:", err);
    return fail("Gagal membuat akun. Coba lagi.", 500);
  }

  return NextResponse.json({ ok: true }, { status: 201 });
}
```

### `app/api/auth/login/route.js`

```js
import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { createSession } from "@/lib/session";
import { sameOrigin, getIp } from "@/lib/security";
import { rateLimit } from "@/lib/rate-limit";
import { normalizeEmail } from "@/lib/validation";

const MAX_FAILED = 5; // gagal 5x → akun dikunci
const LOCK_MS = 15 * 60 * 1000; // kunci 15 menit
const GENERIC = "Email atau kata sandi salah."; // pesan sama agar email tidak bisa ditebak
const DUMMY_HASH = bcrypt.hashSync("dummy-password-for-timing", 12);

const fail = (message, status, headers) =>
  NextResponse.json({ message }, { status, headers });

export async function POST(req) {
  // 1. Anti CSRF
  if (!sameOrigin(req)) return fail("Permintaan tidak valid.", 403);

  // 2. Maksimal 20 percobaan login per IP per 15 menit
  const ip = getIp(req);
  const rl = rateLimit(`login:${ip}`, 20, 15 * 60 * 1000);
  if (!rl.ok) {
    return fail("Terlalu banyak percobaan. Coba lagi nanti.", 429, {
      "Retry-After": String(rl.retryAfter),
    });
  }

  // 3. Baca dan rapikan input
  const body = await req.json().catch(() => null);
  const email = normalizeEmail(body?.email);
  const password = typeof body?.password === "string" ? body.password : "";
  const remember = body?.remember === true;

  if (!email || !password || Buffer.byteLength(password, "utf8") > 72) {
    return fail(GENERIC, 401);
  }

  // 4. Cari user dan cek apakah akun sedang dikunci
  const user = await prisma.user.findUnique({ where: { email } });

  if (user?.lockedUntil && user.lockedUntil > new Date()) {
    return fail(
      "Terlalu banyak percobaan. Coba lagi beberapa menit lagi.",
      429,
    );
  }

  // 5. Selalu jalankan compare agar waktu respons sama (user ada atau tidak)
  const valid = await bcrypt.compare(
    password,
    user?.passwordHash ?? DUMMY_HASH,
  );

  // 6. Gagal: tambah hitungan, kunci akun kalau sudah mencapai batas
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

  // 7. Berhasil: reset hitungan gagal, bersihkan sesi lama yang kedaluwarsa
  await prisma.user.update({
    where: { id: user.id },
    data: { failedLogins: 0, lockedUntil: null },
  });
  await prisma.session.deleteMany({
    where: { userId: user.id, expiresAt: { lt: new Date() } },
  });

  // 8. Buat sesi baru + cookie
  await createSession(user.id, {
    remember,
    ip,
    userAgent: req.headers.get("user-agent"),
  });

  return NextResponse.json({ ok: true });
}
```

### `app/api/auth/logout/route.js`

```js
import { NextResponse } from "next/server";
import { destroySession } from "@/lib/session";
import { sameOrigin } from "@/lib/security";

export async function POST(req) {
  // Anti CSRF
  if (!sameOrigin(req)) {
    return NextResponse.json(
      { message: "Permintaan tidak valid." },
      { status: 403 },
    );
  }
  // Hapus sesi di database dan cookie
  await destroySession();
  return NextResponse.json({ ok: true });
}
```

### `app/api/transactions/route.js`

```js
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/session";
import { sameOrigin } from "@/lib/security";

const unauthorized = () =>
  NextResponse.json({ message: "Belum login." }, { status: 401 });

// Ambil transaksi milik user yang login saja
export async function GET() {
  const user = await getCurrentUser();
  if (!user) return unauthorized();

  const data = await prisma.transaction.findMany({
    where: { userId: user.id }, // kunci "satu akun satu data"
    orderBy: { date: "desc" },
    take: 200,
  });
  return NextResponse.json(data);
}

// Tambah transaksi; userId diambil dari sesi, BUKAN dari body
export async function POST(req) {
  if (!sameOrigin(req)) {
    return NextResponse.json(
      { message: "Permintaan tidak valid." },
      { status: 403 },
    );
  }
  const user = await getCurrentUser();
  if (!user) return unauthorized();

  const body = await req.json().catch(() => null);
  const type = body?.type;
  const amount = Number(body?.amount);
  const category =
    typeof body?.category === "string" ? body.category.trim() : "";
  const note =
    typeof body?.note === "string" ? body.note.trim().slice(0, 500) : null;

  // Validasi input
  if (
    !["income", "expense"].includes(type) ||
    !Number.isFinite(amount) ||
    amount <= 0 ||
    amount > 1e12 ||
    !category ||
    category.length > 50
  ) {
    return NextResponse.json({ message: "Data tidak valid." }, { status: 400 });
  }

  const created = await prisma.transaction.create({
    data: { userId: user.id, type, amount, category, note },
  });
  return NextResponse.json(created, { status: 201 });
}
```

> Untuk ambil/ubah/hapus satu data, selalu sertakan `userId`:
> `where: { id, userId: user.id }` (pakai `findFirst`, `updateMany`, `deleteMany`).

### `next.config.mjs`

```js
// Header keamanan untuk semua halaman
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" }, // cegah di-embed iframe
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false, // sembunyikan info "Next.js"
  async headers() {
    return [{ source: "/(.*)", headers: securityHeaders }];
  },
};

export default nextConfig;
```

### `app/register/page.jsx`

```jsx
import { redirect } from "next/navigation";
import Register from "@/components/auth/register/Register";
import { getCurrentUser } from "@/lib/session";

export default async function Page() {
  // Sudah login → langsung ke dashboard
  if (await getCurrentUser()) redirect("/dashboard");
  return <Register />;
}
```

### `app/login/page.jsx`

```jsx
import { redirect } from "next/navigation";
import Login from "@/components/auth/login/Login";
import { getCurrentUser } from "@/lib/session";

export default async function Page() {
  // Sudah login → langsung ke dashboard
  if (await getCurrentUser()) redirect("/dashboard");
  return <Login />;
}
```

### `app/dashboard/page.jsx`

```jsx
import { requireUser } from "@/lib/session";
import LogoutButton from "@/components/auth/LogoutButton";

export default async function DashboardPage() {
  // Belum login → otomatis ke /login
  const user = await requireUser();

  return (
    <main className="mx-auto max-w-xl p-8">
      <h1 className="text-xl font-bold text-[#16302b]">Halo, {user.name}</h1>
      <p className="mt-1 text-xs text-[#6b7f78]">{user.email}</p>
      <div className="mt-6">
        <LogoutButton />
      </div>
    </main>
  );
}
```

### `components/auth/LogoutButton.jsx`

```jsx
"use client";

import { useRouter } from "next/navigation";

export default function LogoutButton() {
  const router = useRouter();

  async function logout() {
    // Minta server menghapus sesi, lalu kembali ke halaman login
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
    router.refresh();
  }

  return (
    <button
      onClick={logout}
      className="h-10 rounded-lg bg-[#1f8a6b] px-5 text-xs font-semibold text-white transition hover:bg-[#197459]"
    >
      Keluar
    </button>
  );
}
```

---

## 6. Form frontend

`RegisterForm.jsx` dan `LoginForm.jsx` **tidak perlu diubah**. Endpoint, body, dan format error `{ message }` sudah cocok dengan backend di atas.

## 7. Ringkasan API

| Endpoint                  | Body                               | Sukses | Gagal umum              |
| ------------------------- | ---------------------------------- | ------ | ----------------------- |
| `POST /api/auth/register` | `{ name, email, password }`        | `201`  | `400` `403` `409` `429` |
| `POST /api/auth/login`    | `{ email, password, remember }`    | `200`  | `401` `403` `429`       |
| `POST /api/auth/logout`   | kosong                             | `200`  | `403`                   |
| `GET /api/transactions`   | -                                  | `200`  | `401`                   |
| `POST /api/transactions`  | `{ type, amount, category, note }` | `201`  | `400` `401` `403`       |

## 8. Fitur keamanan

| Fitur                             | Dimana            |
| --------------------------------- | ----------------- |
| Hash password bcrypt (cost 12)    | register          |
| Token sesi acak, hash di DB       | `lib/session.js`  |
| Cookie httpOnly + sameSite        | `lib/session.js`  |
| Kunci akun 15 menit (5x gagal)    | login             |
| Rate limit per IP                 | register, login   |
| Pesan login seragam + timing sama | login             |
| Cek Origin (anti CSRF)            | semua POST        |
| Validasi di server                | semua endpoint    |
| Data dikunci per `userId`         | transaksi         |
| Header keamanan                   | `next.config.mjs` |

## 9. Cek di DBeaver

- Tabel `User`: kolom `passwordHash` harus berawalan `$2b$12$...`, `id` berupa UUID.
- Tabel `Session`: muncul satu baris tiap login, terhapus saat logout.
- Tabel `Transaction`: setiap baris punya `userId` pemiliknya.

## 10. Catatan

- Rate limit ini di memori, cukup untuk satu server. Kalau nanti multi-server, pindah ke Redis.
- Pakai HTTPS di production, dan user database terpisah (bukan `postgres`).
- Belum ada CSP (Content-Security-Policy), bisa ditambah belakangan.

## 11. Checklist urutan

- [ ] Buat database `myfin` di DBeaver
- [ ] Isi `.env`
- [ ] Salin `schema.prisma`, jalankan `npx prisma migrate dev --name init`
- [ ] Buat 5 file di `lib/`
- [ ] Buat 3 route di `app/api/auth/` dan 1 di `app/api/transactions/`
- [ ] Buat halaman `register`, `login`, `dashboard` + `LogoutButton`
- [ ] Update `next.config.mjs`
- [ ] Tes: daftar → login → dashboard → keluar, cek tabel di DBeaver
