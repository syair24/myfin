# Dokumentasi API GET Transaksi MyFin

Dokumen ini menjelaskan proses pengambilan daftar transaksi dan perhitungan statistik pengguna pada aplikasi MyFin, mulai dari pemeriksaan session, pengambilan data menggunakan Prisma, perhitungan total pemasukan dan pengeluaran, hingga pengiriman response ke frontend.

## 1. Gambaran Umum

API GET transaksi digunakan untuk mengambil seluruh daftar transaksi dan statistik keuangan milik pengguna yang sedang login.

Data yang dikembalikan terdiri dari:

- **Transactions:** Daftar transaksi milik pengguna.
- **Total Income:** Akumulasi seluruh pemasukan.
- **Total Expense:** Akumulasi seluruh pengeluaran.
- **Balance:** Selisih total pemasukan dan pengeluaran.

API ini digunakan oleh komponen `TransactionOverview.jsx` untuk menampilkan statistik dan `TransactionList.jsx` untuk menampilkan daftar transaksi.

**Alur utama:**

`Frontend → GET API → Session → Prisma → PostgreSQL → JSON Response`

---

## 2. Informasi Endpoint

| Properti    | Nilai                                    |
| ----------- | ---------------------------------------- |
| Endpoint    | `/api/transaksi`                         |
| HTTP Method | `GET`                                    |
| Fungsi      | Mengambil daftar dan statistik transaksi |
| Autentikasi | Session pengguna                         |
| Database    | PostgreSQL melalui Prisma                |
| Cache       | `no-store` pada request frontend         |

File API:

`app/api/transaksi/route.js`

---

## 3. Struktur File Terkait

```text
app/
└── api/
    └── transaksi/
        └── route.js

components/
└── main/
    └── transaksi/
        ├── TransactionOverview.jsx
        ├── TransactionList.jsx
        └── data/
            └── TransactionList.js

lib/
├── prisma.js
└── session.js

generated/
└── prisma/
```

| File                      | Tanggung Jawab                                                                  |
| ------------------------- | ------------------------------------------------------------------------------- |
| `route.js`                | Memproses request GET, autentikasi, pengambilan data, dan perhitungan statistik |
| `TransactionOverview.jsx` | Mengambil dan menampilkan statistik transaksi                                   |
| `TransactionList.jsx`     | Menampilkan daftar transaksi                                                    |
| `data/TransactionList.js` | Mengelola data transaksi di frontend                                            |
| `lib/session.js`          | Mendapatkan identitas pengguna yang sedang login                                |
| `lib/prisma.js`           | Menyediakan Prisma Client                                                       |
| `generated/prisma/`       | Prisma Client hasil generate                                                    |

---

## 4. Diagram Alur GET

```mermaid
flowchart TD
    A["Frontend Request GET"] --> B["GET /api/transaksi"]
    B --> C["getCurrentUser()"]
    C --> D{"Session valid?"}
    D -->|Tidak| E["Response 401"]
    D -->|Ya| F["findMany()"]
    F --> G["Ambil transaksi milik user"]
    G --> H["aggregate() INCOME"]
    H --> I["Hitung total pemasukan"]
    I --> J["aggregate() EXPENSE"]
    J --> K["Hitung total pengeluaran"]
    K --> L["Hitung balance"]
    L --> M["Format Decimal menjadi String"]
    M --> N["Response 200 OK"]
    N --> O["Frontend menerima data"]
```

---

## 5. Pemeriksaan Session

Sebelum mengambil data transaksi, API memeriksa session pengguna menggunakan:

```js
const user = await getCurrentUser();
```

Fungsi `getCurrentUser()` berasal dari `lib/session.js`.

Jika pengguna belum login atau session tidak valid, API mengembalikan:

```json
{
  "success": false,
  "message": "Silakan login terlebih dahulu."
}
```

HTTP Status:

`401 Unauthorized`

Pemeriksaan session memastikan bahwa setiap pengguna hanya dapat mengambil data berdasarkan identitas akun yang sedang login.

---

## 6. Pengambilan Daftar Transaksi

Setelah session dinyatakan valid, API mengambil data menggunakan Prisma:

```js
const transactions = await prisma.transaction.findMany({
  where: {
    userId: user.id,
  },

  orderBy: [
    {
      date: "desc",
    },
    {
      createdAt: "desc",
    },
  ],

  select: {
    id: true,
    type: true,
    title: true,
    amount: true,
    category: true,
    date: true,
    note: true,
    createdAt: true,
  },
});
```

### A. Filter Kepemilikan Data

```js
where: {
  userId: user.id,
}
```

Hanya transaksi milik pengguna yang sedang login yang akan diambil.

### B. Pengurutan Data

```js
orderBy: [{ date: "desc" }, { createdAt: "desc" }];
```

Data diurutkan berdasarkan:

1. Tanggal transaksi terbaru.
2. Waktu pembuatan terbaru jika tanggal transaksi sama.

### C. Field yang Diambil

| Field       | Keterangan             |
| ----------- | ---------------------- |
| `id`        | ID transaksi           |
| `type`      | Jenis transaksi        |
| `title`     | Judul transaksi        |
| `amount`    | Nominal transaksi      |
| `category`  | Kategori transaksi     |
| `date`      | Tanggal transaksi      |
| `note`      | Catatan transaksi      |
| `createdAt` | Waktu transaksi dibuat |

API menggunakan `select` agar hanya field yang dibutuhkan yang dikembalikan.

---

## 7. Perhitungan Statistik

Selain mengambil daftar transaksi, API juga menghitung statistik keuangan menggunakan Prisma Aggregate.

### A. Total Pemasukan

```js
const incomeResult = await prisma.transaction.aggregate({
  where: {
    userId: user.id,
    type: "INCOME",
  },

  _sum: {
    amount: true,
  },
});

const totalIncome = incomeResult._sum.amount ?? 0;
```

Menghitung akumulasi nominal seluruh transaksi dengan jenis `INCOME` milik pengguna yang sedang login.

Jika belum ada pemasukan, nilai default adalah `0`.

### B. Total Pengeluaran

```js
const expenseResult = await prisma.transaction.aggregate({
  where: {
    userId: user.id,
    type: "EXPENSE",
  },

  _sum: {
    amount: true,
  },
});

const totalExpense = expenseResult._sum.amount ?? 0;
```

Menghitung akumulasi nominal seluruh transaksi dengan jenis `EXPENSE` milik pengguna yang sedang login.

Jika belum ada pengeluaran, nilai default adalah `0`.

### C. Total Saldo

```js
const balance = Number(totalIncome) - Number(totalExpense);
```

Saldo dihitung dari selisih total pemasukan dan total pengeluaran.

Rumus:

`Balance = Total Income - Total Expense`

Contoh:

| Statistik         |     Nominal |
| ----------------- | ----------: |
| Total Pemasukan   | Rp8.500.000 |
| Total Pengeluaran |   Rp450.000 |
| Total Saldo       | Rp8.050.000 |

---

## 8. Format Data Response

Prisma menggunakan tipe Decimal untuk menyimpan nominal transaksi.

Sebelum dikirim sebagai JSON, nominal dikonversi menjadi String menggunakan:

```js
amount: transaction.amount.toString();
```

Hal yang sama dilakukan pada statistik:

```js
summary: {
  totalIncome: totalIncome.toString(),
  totalExpense: totalExpense.toString(),
  balance: balance.toString(),
}
```

Tujuannya agar nilai Decimal dikirim dalam format yang aman dan konsisten sebagai JSON.

---

## 9. Response Berhasil

Jika seluruh proses berhasil, API mengembalikan:

HTTP Status:

`200 OK`

Contoh response:

```json
{
  "success": true,
  "message": "Data transaksi berhasil diambil.",
  "data": {
    "transactions": [
      {
        "id": "transaction-id",
        "type": "INCOME",
        "title": "Gaji Bulanan",
        "amount": "8500000",
        "category": "Gaji",
        "date": "2026-12-09T00:00:00.000Z",
        "note": "Gaji bulan Desember",
        "createdAt": "2026-12-09T00:00:00.000Z"
      }
    ],
    "summary": {
      "totalIncome": "8500000",
      "totalExpense": "450000",
      "balance": "8050000"
    }
  }
}
```

### Struktur Response

| Property                    | Keterangan                  |
| --------------------------- | --------------------------- |
| `success`                   | Status keberhasilan request |
| `message`                   | Pesan response              |
| `data.transactions`         | Daftar transaksi pengguna   |
| `data.summary.totalIncome`  | Total pemasukan             |
| `data.summary.totalExpense` | Total pengeluaran           |
| `data.summary.balance`      | Total saldo                 |

---

## 10. Error Handling

Jika terjadi kesalahan saat proses GET, API menangkap error melalui `catch`.

```js
catch (error) {
  console.error("GET /api/transaksi error:", error);

  return NextResponse.json(
    {
      success: false,
      message: "Terjadi kesalahan saat mengambil transaksi.",
    },
    { status: 500 },
  );
}
```

Error asli ditampilkan di terminal server, sedangkan frontend menerima pesan umum.

### HTTP Response Status

| HTTP Status | Keterangan                                    |
| ----------- | --------------------------------------------- |
| `200`       | Data transaksi berhasil diambil               |
| `401`       | Pengguna belum login atau session tidak valid |
| `500`       | Terjadi kesalahan server saat mengambil data  |

---

## 11. Integrasi dengan Frontend

API GET `/api/transaksi` digunakan oleh dua komponen utama.

### A. TransactionOverview.jsx

Digunakan untuk mengambil statistik transaksi.

Data yang digunakan:

```js
result.data.summary;
```

Property yang ditampilkan:

- `totalIncome`
- `totalExpense`
- `balance`

Setelah transaksi berhasil ditambahkan melalui POST, komponen menjalankan kembali GET untuk memperbarui statistik.

### B. TransactionList.jsx

Digunakan untuk mengambil daftar transaksi.

Data yang digunakan:

```js
result.data.transactions;
```

Data tersebut kemudian diproses di frontend untuk kebutuhan:

- Tab pemasukan dan pengeluaran.
- Pencarian transaksi.
- Filter kategori.
- Sorting.
- Pagination.
- Pemilihan transaksi.
- Export CSV.

---

## 12. Keamanan dan Kepemilikan Data

Beberapa ketentuan penting dalam implementasi:

- API memeriksa session sebelum mengambil data.
- `userId` berasal dari hasil autentikasi session.
- Query `findMany()` dibatasi berdasarkan `userId`.
- Query Aggregate pemasukan dibatasi berdasarkan `userId`.
- Query Aggregate pengeluaran dibatasi berdasarkan `userId`.
- Frontend tidak menentukan identitas pemilik data.

Dengan demikian, daftar transaksi dan statistik yang dikembalikan hanya berasal dari akun pengguna yang sedang login.

---

## 13. Status Implementasi

| Fitur                         | Status       |
| ----------------------------- | ------------ |
| API GET transaksi             | Selesai      |
| Pemeriksaan session           | Terintegrasi |
| Pengambilan daftar transaksi  | Terintegrasi |
| Pengurutan transaksi          | Terintegrasi |
| Perhitungan total pemasukan   | Terintegrasi |
| Perhitungan total pengeluaran | Terintegrasi |
| Perhitungan saldo             | Terintegrasi |
| Integrasi TransactionOverview | Terintegrasi |
| Integrasi TransactionList     | Terintegrasi |
| API POST transaksi            | Selesai      |
| API PUT/PATCH transaksi       | Belum dibuat |
| API DELETE transaksi          | Belum dibuat |

---

## 14. Kesimpulan

Method GET bertanggung jawab mengambil daftar transaksi dan menghitung statistik keuangan pengguna.

Alur proses:

`GET /api/transaksi → getCurrentUser() → findMany() → aggregate INCOME → aggregate EXPENSE → Hitung Balance → JSON Response`

API ini menjadi sumber data utama untuk menampilkan daftar transaksi dan ringkasan statistik pada halaman Transaksi MyFin.
