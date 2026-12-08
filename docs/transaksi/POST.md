# Dokumentasi API POST Transaksi MyFin

Dokumen ini menjelaskan alur penambahan transaksi pada aplikasi MyFin, mulai dari data diterima oleh komponen induk, dikirim ke API, pemeriksaan session, validasi backend, hingga penyimpanan ke PostgreSQL menggunakan Prisma.

## 1. Gambaran Umum

Fitur POST transaksi digunakan untuk menyimpan pemasukan dan pengeluaran pengguna.

Setelah pengguna mengisi formulir dan menekan tombol simpan, data diteruskan dari modal ke `TransactionOverview.jsx`. Komponen tersebut mengirim request HTTP POST ke API transaksi.

API memeriksa session pengguna dan memvalidasi data sebelum menyimpannya ke database.

**Alur utama:**

`TransactionModal → TransactionOverview → POST API → Session → Prisma → PostgreSQL`

## 2. Informasi Endpoint

| Properti     | Nilai                      |
| ------------ | -------------------------- |
| Endpoint     | `/api/transaksi`           |
| HTTP Method  | `POST`                     |
| Content-Type | `application/json`         |
| Fungsi       | Menambahkan transaksi baru |
| Autentikasi  | Session pengguna           |
| Database     | PostgreSQL melalui Prisma  |

File API:

`app/api/transaksi/route.js`

## 3. Struktur File Terkait

```text
app/
└── api/
    └── transaksi/
        └── route.js

components/
└── main/
    └── transaksi/
        └── TransactionOverview.jsx

lib/
├── prisma.js
└── session.js

generated/
└── prisma/
```

| File                         | Tanggung Jawab                                             |
| ---------------------------- | ---------------------------------------------------------- |
| `TransactionOverview.jsx`    | Menerima data dari modal dan mengirim request POST.        |
| `app/api/transaksi/route.js` | Memproses request, autentikasi, validasi, dan penyimpanan. |
| `lib/session.js`             | Mendapatkan identitas pengguna yang sedang login.          |
| `lib/prisma.js`              | Menyediakan Prisma Client.                                 |
| `generated/prisma/`          | Prisma Client hasil generate.                              |

## 4. Diagram Alur POST

```mermaid
flowchart TD
    A["Pengguna mengisi formulir"] --> B["TransactionModal"]
    B --> C["Validasi awal"]
    C --> D["onSave(transactionData)"]
    D --> E["handleSaveTransaction()"]
    E --> F["POST /api/transaksi"]
    F --> G["getCurrentUser()"]
    G --> H{"Session valid?"}
    H -->|Tidak| I["Response 401"]
    H -->|Ya| J["Validasi data backend"]
    J --> K{"Data valid?"}
    K -->|Tidak| L["Response 400"]
    K -->|Ya| M["prisma.transaction.create()"]
    M --> N[("PostgreSQL")]
    N --> O["Response 201 Created"]
    O --> P["Modal ditutup"]
```

## 5. Proses Pengiriman Data

### 5.1 Menerima Data dari Modal

`TransactionOverview.jsx` menerima data melalui fungsi `handleSaveTransaction(data)`.

Modal tidak melakukan request API secara langsung. Tugas modal hanya mengumpulkan input dan menyerahkan data melalui callback `onSave`.

### 5.2 Mengirim Request POST

Komponen induk mengirim request ke endpoint:

```js
async function handleSaveTransaction(data) {
  const response = await fetch("/api/transaksi", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Gagal menyimpan transaksi.");
  }

  setIsModalOpen(false);
  console.log("Transaksi berhasil disimpan:", result.data);
}
```

Jika request gagal, error dilempar agar dapat ditangani oleh modal.

Jika berhasil, modal ditutup.

## 6. Request Body

Contoh data yang dikirim frontend:

```json
{
  "type": "EXPENSE",
  "title": "Belanja Bulanan",
  "amount": 450000,
  "category": "Belanja",
  "date": "2026-12-09",
  "note": "Belanja kebutuhan rumah"
}
```

### Field Request

| Field      | Tipe          | Keterangan                          |
| ---------- | ------------- | ----------------------------------- |
| `type`     | String        | `INCOME` atau `EXPENSE`.            |
| `title`    | String        | Judul transaksi.                    |
| `amount`   | Number        | Nominal transaksi.                  |
| `category` | String        | Kategori transaksi.                 |
| `date`     | String        | Tanggal dengan format `YYYY-MM-DD`. |
| `note`     | String / null | Catatan tambahan.                   |

Frontend tidak mengirim `userId`. Identitas pengguna ditentukan oleh backend melalui session.

Field `source` tidak digunakan dalam implementasi transaksi saat ini.

## 7. Pemeriksaan Session

API menggunakan fungsi `getCurrentUser()` dari `lib/session.js`.

```js
const user = await getCurrentUser();
```

Secara garis besar, proses pemeriksaan session:

1. Membaca cookie `session`.
2. Menghitung hash token session.
3. Mencari session berdasarkan `tokenHash`.
4. Memeriksa masa berlaku session.
5. Mengembalikan data pengguna jika session valid.

Jika pengguna belum login atau session tidak valid, API mengembalikan:

`401 Unauthorized`

API menggunakan `getCurrentUser()`, bukan `requireUser()`, agar request API dapat mengembalikan response JSON dan status HTTP, bukan melakukan redirect ke halaman login.

## 8. Validasi Backend

Sebelum menyimpan transaksi, API memvalidasi:

- `type` harus `INCOME` atau `EXPENSE`.
- `title` wajib diisi dan maksimal 100 karakter.
- `amount` harus berupa nominal positif dengan maksimal dua angka desimal dan sesuai batas yang ditentukan API.
- `category` wajib diisi.
- `date` harus menggunakan format `YYYY-MM-DD` dan merupakan tanggal valid.
- `note` bersifat opsional dan maksimal 500 karakter.

Jika data tidak valid, API mengembalikan:

`400 Bad Request`

Validasi backend tetap wajib dilakukan meskipun frontend sudah melakukan validasi awal.

## 9. Penyimpanan ke Database

Jika session dan data valid, API menjalankan operasi Prisma:

```js
const transaction = await prisma.transaction.create({
  data: {
    userId: user.id,
    type,
    title: title.trim(),
    amount: amountString,
    category: category.trim(),
    date: transactionDate,
    note: note?.trim() || null,
  },
});
```

`userId` diambil dari pengguna yang terautentikasi melalui session, bukan dari request frontend.

Dengan demikian, transaksi secara otomatis dikaitkan dengan akun yang sedang login.

Jika penyimpanan berhasil, API mengembalikan:

`201 Created`

Data transaksi yang dikembalikan merupakan hasil penyimpanan Prisma.

## 10. Response Status

| HTTP Status | Keterangan                                       |
| ----------- | ------------------------------------------------ |
| `201`       | Transaksi berhasil disimpan.                     |
| `400`       | Data transaksi tidak valid.                      |
| `401`       | Pengguna belum login atau session tidak valid.   |
| `500`       | Terjadi kesalahan server saat memproses request. |

## 11. Keamanan dan Kepemilikan Data

Beberapa ketentuan penting dalam implementasi:

- Identitas pengguna berasal dari session.
- Frontend tidak boleh menentukan `userId` untuk transaksi.
- Backend wajib memvalidasi data sebelum menyimpan.
- Transaksi dikaitkan dengan pengguna yang sedang login.
- Field `source` tidak digunakan.

Dengan cara ini, pengguna tidak dapat menentukan pemilik transaksi hanya dengan mengubah payload request.

## 12. Status Implementasi

| Fitur                   | Status       |
| ----------------------- | ------------ |
| API POST transaksi      | Selesai      |
| Pemeriksaan session     | Terintegrasi |
| Validasi backend        | Terintegrasi |
| Penyimpanan Prisma      | Terintegrasi |
| Penyimpanan PostgreSQL  | Terintegrasi |
| API GET transaksi       | Belum dibuat |
| API PUT/PATCH transaksi | Belum dibuat |
| API DELETE transaksi    | Belum dibuat |

**Catatan:** API transaksi saat ini baru memiliki method POST. Dokumentasi ini tidak menganggap method GET, PUT/PATCH, dan DELETE sudah tersedia.

## 13. Kesimpulan

Method POST bertanggung jawab menambahkan transaksi baru ke database.

Alur proses:

`TransactionModal → TransactionOverview → POST /api/transaksi → getCurrentUser() → Validasi → Prisma → PostgreSQL`

Pemisahan frontend dan backend membuat modal tidak perlu mengetahui detail database, sedangkan API bertanggung jawab terhadap autentikasi, validasi, dan penyimpanan data.
