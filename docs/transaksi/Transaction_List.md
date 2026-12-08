# Transaction List

Dokumentasi fitur daftar transaksi MyFin.

## 1. Lokasi File

```text
components/
└── main/
    └── transaksi/
        ├── TransactionList.jsx
        └── data/
            └── TransactionList.js
```

Pembagian tanggung jawab:

| File                      | Tanggung Jawab                                                                     |
| ------------------------- | ---------------------------------------------------------------------------------- |
| `TransactionList.jsx`     | UI dan tampilan daftar transaksi                                                   |
| `data/TransactionList.js` | State, pengambilan data API, filter, sorting, pagination, checkbox, dan export CSV |

Pemisahan ini bertujuan agar kode UI dan logic tidak bercampur.

---

## 2. TransactionList.jsx

File ini bertanggung jawab untuk menampilkan seluruh antarmuka daftar transaksi.

### Komponen UI

- **Tabs Transaksi:** Menampilkan semua transaksi, pemasukan, dan pengeluaran.
- **Search:** Mencari transaksi berdasarkan nama atau catatan.
- **Filter Kategori:** Memfilter transaksi berdasarkan kategori.
- **Sorting:** Mengurutkan transaksi berdasarkan tanggal atau jumlah.
- **Transaction Table:** Menampilkan data transaksi.
- **Checkbox:** Memilih satu atau seluruh transaksi pada halaman aktif.
- **Export CSV:** Mengunduh transaksi ke dalam format CSV.
- **Pagination:** Berpindah halaman daftar transaksi.

### Penggunaan Custom Hook

```jsx
const {
  isLoading,
  errorMessage,
  activeTab,
  setActiveTab,
  search,
  setSearch,
  category,
  setCategory,
  sortBy,
  setSortBy,
  setPage,
  selectedIds,
  categoryOptions,
  tabCounts,
  filteredTransactions,
  totalItems,
  totalPages,
  currentPage,
  startIndex,
  pageItems,
  isAllSelected,
  toggleSelectAll,
  toggleSelectOne,
  handleExportCsv,
} = useTransactionList();
```

Semua data dan fungsi UI diperoleh dari `useTransactionList()`.

---

## 3. TransactionList.js

File ini menyimpan seluruh logic yang digunakan oleh `TransactionList.jsx`.

### A. Constants

**PAGE_SIZE**

```js
const PAGE_SIZE = 5;
```

Menentukan jumlah transaksi yang ditampilkan dalam satu halaman.

**MONTH_NAMES**

Menyimpan nama bulan untuk kebutuhan format tanggal dalam bahasa Indonesia.

**TRANSACTION_TABS**

Menyimpan pilihan tab:

- Semua
- Pemasukan
- Pengeluaran

**SORT_OPTIONS**

Menyimpan pilihan pengurutan:

- Terbaru
- Terlama
- Jumlah tertinggi
- Jumlah terendah

### B. Helper Functions

**formatDate(value)**

Mengubah tanggal transaksi menjadi format:

```text
26 Nov 2026
```

**formatRupiah(value)**

Mengubah angka menjadi format nominal Rupiah dengan pemisah ribuan berupa titik.

**formatSignedAmount(item)**

Menampilkan nominal berdasarkan jenis transaksi:

```text
+Rp8.500.000
−Rp450.000
```

### C. GET Transactions

Ketika komponen pertama kali dimuat, hook menjalankan request:

```http
GET /api/transaksi
```

Request menggunakan:

```js
fetch("/api/transaksi", {
  method: "GET",
  cache: "no-store",
});
```

API mengambil transaksi milik pengguna yang sedang login.

Data yang diterima kemudian disesuaikan dengan kebutuhan UI:

```js
const formattedTransactions = result.data.transactions.map((item) => ({
  ...item,
  type: item.type === "INCOME" ? "income" : "expense",
  amount: Number(item.amount),
  note: item.note || "",
}));
```

Tujuannya:

- Mengubah `INCOME` menjadi `income`.
- Mengubah `EXPENSE` menjadi `expense`.
- Mengubah nominal menjadi Number.
- Menghindari nilai `null` pada catatan.

### D. Category Options

Mengambil seluruh kategori unik dari data transaksi.

Kategori yang sama hanya akan ditampilkan satu kali pada dropdown filter.

### E. Transaction Tab Counts

Menghitung jumlah transaksi berdasarkan jenisnya.

Contoh:

| Tab         | Jumlah |
| ----------- | -----: |
| Semua       |     20 |
| Pemasukan   |      8 |
| Pengeluaran |     12 |

Jumlah akan menyesuaikan data yang diterima dari API.

### F. Filtering dan Searching

Data transaksi diproses berdasarkan tiga kondisi:

1. Tab aktif: Semua, Pemasukan, atau Pengeluaran.
2. Kategori: Menampilkan kategori yang dipilih.
3. Search: Mencari berdasarkan judul transaksi atau catatan.

Semua kondisi filter diterapkan secara bersamaan.

### G. Sorting

Pengurutan transaksi menggunakan empat pilihan:

| Value     | Fungsi            |
| --------- | ----------------- |
| `newest`  | Tanggal terbaru   |
| `oldest`  | Tanggal terlama   |
| `highest` | Nominal tertinggi |
| `lowest`  | Nominal terendah  |

Sorting dilakukan setelah proses filtering.

### H. Pagination

Pagination membatasi jumlah transaksi yang ditampilkan pada setiap halaman.

Dengan `PAGE_SIZE = 5`, setiap halaman menampilkan maksimal lima transaksi.

Logic pagination menggunakan:

- `totalItems`: Jumlah transaksi setelah filter.
- `totalPages`: Total halaman.
- `currentPage`: Halaman aktif.
- `startIndex`: Posisi awal data.
- `pageItems`: Data yang ditampilkan pada halaman aktif.

### I. Checkbox Selection

Fitur checkbox digunakan untuk memilih transaksi yang akan diekspor.

State yang digunakan:

```js
const [selectedIds, setSelectedIds] = useState(new Set());
```

ID transaksi disimpan menggunakan `Set` agar tidak terjadi duplikasi.

**toggleSelectOne(id)**

Memilih atau membatalkan pilihan satu transaksi.

**toggleSelectAll()**

Memilih atau membatalkan pilihan seluruh transaksi pada halaman aktif.

**isAllSelected**

Menentukan apakah seluruh transaksi pada halaman aktif sudah dipilih.

Pemilihan transaksi tidak langsung menjalankan proses export.

### J. Export CSV

Fungsi `handleExportCsv()` bertanggung jawab membuat dan mengunduh file CSV.

Aturan export:

| Kondisi                     | Data yang Diekspor             |
| --------------------------- | ------------------------------ |
| Tidak ada transaksi dipilih | Semua transaksi hasil filter   |
| Satu transaksi dipilih      | Hanya transaksi tersebut       |
| Beberapa transaksi dipilih  | Hanya transaksi yang dipilih   |
| Semua transaksi dipilih     | Seluruh transaksi yang dipilih |

Kolom CSV:

| Kolom     | Keterangan                 |
| --------- | -------------------------- |
| Tanggal   | Tanggal transaksi          |
| Transaksi | Nama transaksi             |
| Catatan   | Catatan transaksi          |
| Kategori  | Kategori transaksi         |
| Jenis     | Pemasukan atau pengeluaran |
| Jumlah    | Nominal transaksi          |

File hasil export:

```text
transaksi.csv
```

Karakter UTF-8 BOM digunakan agar karakter bahasa Indonesia dapat terbaca dengan baik pada aplikasi spreadsheet.

---

## 4. Alur Kerja Fitur

```text
TransactionList.jsx
        |
        v
useTransactionList()
        |
        v
GET /api/transaksi
        |
        v
Data transaksi diterima
        |
        v
Format data
        |
        v
Filtering dan Searching
        |
        v
Sorting
        |
        v
Pagination
        |
        v
Tampilkan transaksi
        |
        v
Checkbox Selection
        |
        v
Export CSV
```

---

## 5. State Management

| State          | Fungsi                           |
| -------------- | -------------------------------- |
| `transactions` | Menyimpan seluruh data transaksi |
| `isLoading`    | Status pengambilan data          |
| `errorMessage` | Menyimpan pesan error            |
| `activeTab`    | Tab transaksi aktif              |
| `search`       | Kata kunci pencarian             |
| `category`     | Kategori yang dipilih            |
| `sortBy`       | Metode pengurutan                |
| `page`         | Halaman aktif                    |
| `selectedIds`  | ID transaksi yang dipilih        |

---

## 6. Catatan Pengembangan

- Data transaksi berasal dari database melalui API GET `/api/transaksi`.
- Tidak menggunakan dummy data.
- Data transaksi tetap mengikuti autentikasi pengguna.
- Filter dan sorting dilakukan di sisi client.
- Pagination dilakukan di sisi client.
- Checkbox hanya mengatur transaksi yang dipilih.
- Export CSV menggunakan data hasil filter dan pilihan checkbox.
- Komponen UI dan logic dipisahkan agar lebih mudah dikembangkan dan dipelihara.

**Kesimpulan:** `TransactionList.jsx` bertanggung jawab atas tampilan, sedangkan `data/TransactionList.js` bertanggung jawab atas pengolahan data dan seluruh fungsi daftar transaksi.
