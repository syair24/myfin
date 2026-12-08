# Transaction Overview

Dokumentasi fitur ringkasan transaksi MyFin.

## 1. Lokasi File

```text
components/
└── main/
    └── transaksi/
        ├── TransactionOverview.jsx
        └── TransactionModal.jsx
```

Pembagian tanggung jawab:

| File                      | Tanggung Jawab                                               |
| ------------------------- | ------------------------------------------------------------ |
| `TransactionOverview.jsx` | Menampilkan header, statistik transaksi, dan mengelola modal |
| `TransactionModal.jsx`    | Menampilkan form tambah transaksi                            |

Logic pengambilan dan penyimpanan data berada di dalam `TransactionOverview.jsx`.

---

## 2. TransactionOverview.jsx

Komponen ini bertanggung jawab untuk menampilkan bagian atas halaman transaksi, termasuk ringkasan saldo, pemasukan, dan pengeluaran.

### A. Header Transaksi

Menampilkan:

- Judul halaman Transaksi.
- Deskripsi halaman.
- Tombol filter waktu dengan label `Semua waktu`.
- Tombol `Tambah transaksi`.

Tombol tambah transaksi digunakan untuk membuka `TransactionModal`.

### B. Format Rupiah

Helper function:

```js
function formatRupiah(value) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(Number(value) || 0);
}
```

Fungsi ini mengubah nominal menjadi format mata uang Rupiah.

Contoh:

```text
8500000 → Rp8.500.000
450000  → Rp450.000
```

### C. State Modal

```js
const [isModalOpen, setIsModalOpen] = useState(false);
```

Digunakan untuk mengatur kondisi modal.

- `false`: Modal tertutup.
- `true`: Modal terbuka.

Modal dibuka melalui tombol `Tambah transaksi` dan ditutup melalui callback `onClose`.

### D. State Data Transaksi

**Summary**

```js
const [summary, setSummary] = useState({
  totalIncome: 0,
  totalExpense: 0,
  balance: 0,
});
```

Menyimpan statistik transaksi dari API.

| Property       | Keterangan                        |
| -------------- | --------------------------------- |
| `totalIncome`  | Total seluruh pemasukan           |
| `totalExpense` | Total seluruh pengeluaran         |
| `balance`      | Selisih pemasukan dan pengeluaran |

**Loading**

```js
const [isLoading, setIsLoading] = useState(true);
```

Digunakan untuk menampilkan status loading ketika data sedang diambil dari API.

**Error Message**

```js
const [errorMessage, setErrorMessage] = useState("");
```

Menyimpan pesan kesalahan ketika pengambilan data transaksi gagal.

---

## 3. GET Transactions

GET digunakan untuk mengambil statistik transaksi dari database melalui API.

**Endpoint:**

```http
GET /api/transaksi
```

### A. Fungsi loadTransactions

```js
const loadTransactions = useCallback(async () => {
  // GET API
}, []);
```

Fungsi ini bertanggung jawab mengambil data statistik dan memperbarui state `summary`.

### B. Request API

```js
const response = await fetch("/api/transaksi", {
  method: "GET",
  cache: "no-store",
});
```

Request menggunakan `cache: "no-store"` agar data yang diambil tidak menggunakan cache.

### C. Response API

Contoh struktur summary dari API:

```json
{
  "totalIncome": "8500000",
  "totalExpense": "450000",
  "balance": "8050000"
}
```

Data statistik disimpan menggunakan:

```js
setSummary(result.data.summary);
```

### D. Load Data Saat Halaman Dibuka

```js
useEffect(() => {
  const fetchData = async () => {
    await loadTransactions();
  };

  fetchData();
}, [loadTransactions]);
```

Ketika komponen pertama kali dimuat, `loadTransactions()` dijalankan untuk mengambil statistik terbaru dari database.

### E. Alur GET

1. Menghapus pesan error sebelumnya.
2. Mengirim request GET ke `/api/transaksi`.
3. Membaca response JSON.
4. Memeriksa status response.
5. Menyimpan statistik menggunakan `setSummary()`.
6. Mengatur loading menjadi selesai.
7. Menampilkan pesan error jika request gagal.

### F. Error Handling GET

Jika GET gagal, komponen menampilkan pesan error dan tombol `Coba lagi`.

```jsx
{
  !isLoading && errorMessage && (
    <div className="space-y-2">
      <p className="text-sm text-red-500">{errorMessage}</p>

      <button onClick={loadTransactions}>Coba lagi</button>
    </div>
  );
}
```

Tombol tersebut menjalankan ulang fungsi `loadTransactions()`.

### G. Alur Kerja GET

```text
TransactionOverview
        |
        v
useEffect
        |
        v
loadTransactions()
        |
        v
GET /api/transaksi
        |
        v
API mengambil data database
        |
        v
Response summary
        |
        v
setSummary()
        |
        v
Tampilkan statistik
```

---

## 4. POST Transaction

POST digunakan untuk mengirim data transaksi dari modal ke API agar disimpan ke database.

**Endpoint:**

```http
POST /api/transaksi
```

### A. Fungsi handleSaveTransaction

```js
async function handleSaveTransaction(data) {
  // POST API
}
```

Fungsi ini menerima data dari `TransactionModal` dan mengirimkannya ke API.

### B. Request API

```js
const response = await fetch("/api/transaksi", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify(data),
});
```

Data form dikirim dalam format JSON.

### C. Alur POST

1. Pengguna mengisi form pada `TransactionModal`.
2. Pengguna menekan tombol simpan.
3. Data form diteruskan melalui `onSave`.
4. `handleSaveTransaction()` mengirim data ke API.
5. API melakukan validasi dan menyimpan transaksi ke database.
6. Jika berhasil, modal ditutup.
7. `loadTransactions()` dipanggil kembali untuk memperbarui statistik.

### D. Menutup Modal

```js
setIsModalOpen(false);
```

Modal ditutup setelah transaksi berhasil disimpan.

### E. Memperbarui Statistik

```js
await loadTransactions();
```

Setelah POST berhasil, GET dijalankan kembali untuk mengambil statistik terbaru dari database.

Dengan begitu, statistik tidak perlu dihitung secara manual di frontend.

### F. Integrasi TransactionModal

Modal dipanggil ketika `isModalOpen` bernilai `true`.

```jsx
{
  isModalOpen && (
    <TransactionModal
      onClose={() => setIsModalOpen(false)}
      onSave={handleSaveTransaction}
    />
  );
}
```

Terdapat dua callback:

| Callback  | Fungsi                                        |
| --------- | --------------------------------------------- |
| `onClose` | Menutup modal                                 |
| `onSave`  | Mengirim data form untuk disimpan melalui API |

### G. Error Handling POST

Jika response POST gagal, fungsi akan melempar error:

```js
if (!response.ok) {
  throw new Error(result.message || "Gagal menyimpan transaksi.");
}
```

Error tersebut dapat ditangani oleh komponen modal.

### H. Alur Kerja POST

```text
Klik Tambah Transaksi
        |
        v
TransactionModal terbuka
        |
        v
Pengguna mengisi form
        |
        v
onSave(data)
        |
        v
handleSaveTransaction()
        |
        v
POST /api/transaksi
        |
        v
Database menyimpan transaksi
        |
        v
Modal ditutup
        |
        v
loadTransactions()
        |
        v
Statistik diperbarui
```

---

## 5. Transaction Statistics

Statistik dibentuk melalui array `statistics`.

Terdapat tiga kartu ringkasan:

| Statistik         | Sumber Data            |
| ----------------- | ---------------------- |
| Total Saldo       | `summary.balance`      |
| Total Pemasukan   | `summary.totalIncome`  |
| Total Pengeluaran | `summary.totalExpense` |

Setiap kartu memiliki:

- Judul statistik.
- Nominal Rupiah.
- Deskripsi.
- Icon.
- Style berdasarkan jenis statistik.

### Loading Statistics

Ketika data masih dimuat:

```jsx
{
  isLoading ? "Memuat..." : formatRupiah(item.amount);
}
```

Setelah data berhasil diterima, nominal akan ditampilkan dalam format Rupiah.

---

## 6. Kesimpulan

`TransactionOverview.jsx` memiliki tiga tanggung jawab utama:

1. Menampilkan header dan ringkasan statistik transaksi.
2. Mengambil statistik terbaru melalui API GET `/api/transaksi`.
3. Mengelola proses tambah transaksi melalui `TransactionModal` dan API POST `/api/transaksi`.

Data statistik diperbarui setelah transaksi berhasil disimpan, sehingga nominal yang ditampilkan mengikuti data terbaru dari database.
