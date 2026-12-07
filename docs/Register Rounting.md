# Jalur & Koneksi API: Halaman Register myfin

## 1. Struktur file

```
app/
├── register/page.jsx            → halaman /register (render <Register />)
├── login/page.jsx               → halaman /login        (belum dibuat)
├── syarat/page.jsx              → halaman /syarat       (belum dibuat)
├── privasi/page.jsx             → halaman /privasi      (belum dibuat)
├── bantuan/page.jsx             → halaman /bantuan      (belum dibuat)
└── api/
    └── auth/
        └── register/route.js    → POST /api/auth/register (belum dibuat)

components/auth/register/
├── Register.jsx                 → pembungkus (server component)
├── RegisterAside.jsx            → panel kiri (statis, server component)
├── RegisterPanel.jsx            → panel kanan (header, judul, footer)
└── RegisterForm.jsx             → form ("use client", satu-satunya yang konek API)
```

## 2. Alur render komponen

```
app/register/page.jsx
└── Register.jsx
    ├── RegisterAside.jsx          (tanpa link, tanpa API)
    └── RegisterPanel.jsx
        ├── Link → /bantuan
        ├── RegisterForm.jsx       ← KONEK API
        │   ├── Link → /syarat
        │   └── Link → /privasi
        ├── Link → /login
        └── Link → /privasi        (footer)
```

## 3. Tabel navigasi (Link)

| Lokasi di UI                  | Komponen        | Tujuan     | Keterangan                          |
| ----------------------------- | --------------- | ---------- | ----------------------------------- |
| Header kanan "Pusat bantuan"  | `RegisterPanel` | `/bantuan` | Halaman bantuan                     |
| Checkbox "Syarat & Ketentuan" | `RegisterForm`  | `/syarat`  | Halaman syarat & ketentuan          |
| Checkbox "Kebijakan Privasi"  | `RegisterForm`  | `/privasi` | Halaman kebijakan privasi           |
| "Sudah punya akun? Masuk"     | `RegisterPanel` | `/login`   | Halaman login                       |
| Footer "Kebijakan privasi"    | `RegisterPanel` | `/privasi` | Sama dengan halaman privasi di atas |
| Setelah register **berhasil** | `RegisterForm`  | `/login`   | Lewat `router.push("/login")`       |

## 4. Koneksi API

Hanya **`RegisterForm.jsx`** yang memanggil API. Komponen lain murni tampilan.

### Endpoint

```
POST /api/auth/register
Content-Type: application/json
```

### Request body

```json
{
  "name": "Budi Santoso",
  "email": "budi@email.com",
  "password": "minimal8karakter"
}
```

> `confirm` dan `terms` hanya dicek di frontend, tidak dikirim ke server.

### Response yang diharapkan frontend

| Kondisi                     | Status                | Body                                      | Perilaku frontend                           |
| --------------------------- | --------------------- | ----------------------------------------- | ------------------------------------------- |
| Sukses                      | `200` / `201`         | bebas                                     | Redirect ke `/login`                        |
| Gagal (email dipakai, dll.) | `400` / `409` / `422` | `{ "message": "Email sudah terdaftar." }` | Tampil di kotak error merah (`serverError`) |
| Gagal tanpa body            | `5xx`                 | kosong / bukan JSON                       | Tampil "Gagal membuat akun. Coba lagi."     |

Field `message` di body error akan ditampilkan langsung ke pengguna, jadi isi dengan teks yang ramah.

## 5. Validasi

**Di frontend** (`RegisterForm.validate()`):

- Nama tidak boleh kosong
- Email wajib dan formatnya valid
- Kata sandi minimal 8 karakter
- Konfirmasi kata sandi harus sama
- Checkbox syarat harus dicentang

**Di backend** (wajib diulang, jangan hanya percaya frontend):

- Semua aturan di atas, kecuali konfirmasi dan checkbox
- Cek email belum terdaftar
- Hash password (bcrypt/argon2) sebelum disimpan

## 6. Contoh kerangka `app/api/auth/register/route.js`

```js
import { NextResponse } from "next/server";

export async function POST(req) {
  const { name, email, password } = await req.json();

  if (!name?.trim() || !/^\S+@\S+\.\S+$/.test(email) || password?.length < 8) {
    return NextResponse.json({ message: "Data tidak valid." }, { status: 400 });
  }

  // TODO: cek email sudah terdaftar -> 409 { message: "Email sudah terdaftar." }
  // TODO: hash password, simpan user ke database

  return NextResponse.json({ ok: true }, { status: 201 });
}
```

## 7. Checklist yang perlu dibuat

- [ ] `app/register/page.jsx`
- [ ] `app/api/auth/register/route.js`
- [ ] `app/login/page.jsx` (tujuan redirect setelah sukses)
- [ ] `app/syarat/page.jsx`
- [ ] `app/privasi/page.jsx`
- [ ] `app/bantuan/page.jsx`
