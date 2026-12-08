# Jalur & Koneksi API: Halaman Login myfin

## 1. Struktur file

```
app/
├── login/page.jsx               → halaman /login (render <Login />)
├── register/page.jsx            → halaman /register    (sudah ada)
├── dashboard/page.jsx           → halaman /dashboard   (belum dibuat)
├── lupa-sandi/page.jsx          → halaman /lupa-sandi  (belum dibuat)
├── privasi/page.jsx             → halaman /privasi     (belum dibuat)
├── bantuan/page.jsx             → halaman /bantuan     (belum dibuat)
└── api/
    └── auth/
        └── login/route.js       → POST /api/auth/login (belum dibuat)

components/auth/login/
├── Login.jsx                    → pembungkus (server component)
├── LoginAside.jsx               → panel kiri (statis, server component)
├── LoginPanel.jsx               → panel kanan (header, judul, footer)
└── LoginForm.jsx                → form ("use client", satu-satunya yang konek API)
```

## 2. Alur render komponen

```
app/login/page.jsx
└── Login.jsx
    ├── LoginAside.jsx             (tanpa link, tanpa API)
    └── LoginPanel.jsx
        ├── Link → /bantuan
        ├── LoginForm.jsx          ← KONEK API
        │   └── Link → /lupa-sandi
        ├── Link → /register
        └── Link → /privasi        (footer)
```

## 3. Tabel navigasi (Link)

| Lokasi di UI                        | Komponen     | Tujuan        | Keterangan                                                |
| ----------------------------------- | ------------ | ------------- | --------------------------------------------------------- |
| Header kanan "Pusat bantuan"        | `LoginPanel` | `/bantuan`    | Halaman bantuan                                           |
| "Lupa kata sandi?"                  | `LoginForm`  | `/lupa-sandi` | Halaman reset kata sandi                                  |
| "Belum punya akun? Daftar sekarang" | `LoginPanel` | `/register`   | Halaman register                                          |
| Footer "Kebijakan privasi"          | `LoginPanel` | `/privasi`    | Halaman kebijakan privasi                                 |
| Setelah login **berhasil**          | `LoginForm`  | `/dashboard`  | Lewat `router.push("/dashboard")` lalu `router.refresh()` |

## 4. Koneksi API

Hanya **`LoginForm.jsx`** yang memanggil API. Komponen lain murni tampilan.

### Endpoint

```
POST /api/auth/login
Content-Type: application/json
```

### Request body

```json
{
  "email": "budi@email.com",
  "password": "kataSandiUser",
  "remember": true
}
```

> `remember` bernilai `true` kalau checkbox "Ingat saya" dicentang. Gunakan ini di backend untuk menentukan masa berlaku sesi/cookie (misal 30 hari vs sesi browser).

### Response yang diharapkan frontend

| Kondisi           | Status | Body                                            | Perilaku frontend                             |
| ----------------- | ------ | ----------------------------------------------- | --------------------------------------------- |
| Sukses            | `200`  | bebas (session disimpan lewat cookie)           | Redirect ke `/dashboard` + `router.refresh()` |
| Email/sandi salah | `401`  | `{ "message": "Email atau kata sandi salah." }` | Tampil di kotak error merah (`serverError`)   |
| Gagal tanpa body  | `5xx`  | kosong / bukan JSON                             | Tampil "Email atau kata sandi salah."         |

Field `message` di body error akan ditampilkan langsung ke pengguna. Untuk login, sebaiknya pesan tidak membedakan "email tidak ditemukan" dan "sandi salah" supaya tidak membocorkan email mana yang terdaftar.

## 5. Validasi

**Di frontend** (`LoginForm.validate()`):

- Email wajib dan formatnya valid
- Kata sandi wajib diisi (tanpa batas minimal, karena yang dicek server)

**Di backend** (wajib):

- Cari user berdasarkan email
- Bandingkan password dengan hash (bcrypt/argon2)
- Buat sesi atau token, simpan di cookie `httpOnly`, `secure`, `sameSite`
- Atur masa berlaku cookie berdasarkan `remember`
- Pertimbangkan rate limiting untuk mencegah brute force

## 6. Contoh kerangka `app/api/auth/login/route.js`

```js
import { NextResponse } from "next/server";
import { cookies } from "next/headers";

export async function POST(req) {
  const { email, password, remember } = await req.json();

  if (!/^\S+@\S+\.\S+$/.test(email ?? "") || !password) {
    return NextResponse.json(
      { message: "Email atau kata sandi salah." },
      { status: 401 },
    );
  }

  // TODO: cari user di database berdasarkan email
  // TODO: bandingkan password dengan hash
  // Kalau tidak cocok:
  //   return NextResponse.json({ message: "Email atau kata sandi salah." }, { status: 401 });

  const token = "TODO-buat-token-atau-session-id";

  (await cookies()).set("session", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: remember ? 60 * 60 * 24 * 30 : undefined, // 30 hari, atau sesi browser
  });

  return NextResponse.json({ ok: true });
}
```

## 7. Hubungan dengan halaman register

```
/register ──(sukses daftar)──▶ /login ──(sukses masuk)──▶ /dashboard
    ▲                            │  ▲
    └──── "Daftar sekarang" ─────┘  └── "Masuk" (dari halaman register)
```

## 8. Checklist yang perlu dibuat

- [ ] `app/login/page.jsx`
- [ ] `app/api/auth/login/route.js`
- [ ] `app/dashboard/page.jsx` (tujuan redirect setelah login)
- [ ] `app/lupa-sandi/page.jsx`
- [ ] `app/privasi/page.jsx`
- [ ] `app/bantuan/page.jsx`
- [ ] (opsional) `middleware.js` untuk melindungi `/dashboard` dan mengalihkan user yang sudah login dari `/login`
