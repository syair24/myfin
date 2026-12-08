# Dokumentasi Modal Transaksi MyFin

Dokumen ini menjelaskan struktur dan pembagian tanggung jawab komponen modal transaksi MyFin, khususnya pemisahan antara UI dan logic.

## 1. Gambaran Umum

Modal transaksi digunakan untuk menerima input pemasukan dan pengeluaran dari pengguna.

Agar kode lebih terstruktur dan mudah dikembangkan, modal dipisahkan menjadi dua file:

- `TransactionModal.jsx` untuk tampilan UI.
- `data/TransactionModal.js` untuk logic dan pengelolaan state.

Pemisahan ini membuat kode tampilan tidak bercampur dengan fungsi pengolahan formulir.

## 2. Struktur File

```text
components/
└── main/
    └── transaksi/
        ├── TransactionOverview.jsx
        ├── TransactionModal.jsx
        └── data/
            ├── TransactionModal.js
            └── transaksi-dummy-data.js
```

## 3. TransactionModal.jsx — UI

**Lokasi:** `components/main/transaksi/TransactionModal.jsx`

File ini bertanggung jawab terhadap tampilan modal.

Tanggung jawab:

- Menampilkan pilihan pemasukan dan pengeluaran.
- Menampilkan input nominal.
- Menampilkan pilihan kategori.
- Menampilkan input tanggal.
- Menampilkan input judul transaksi.
- Menampilkan input catatan.
- Menampilkan tombol batal dan simpan.
- Menampilkan pesan error.
- Menampilkan status loading.
- Menggunakan React Portal untuk menampilkan modal.

File ini mengambil state dan handler dari custom hook.

Contoh import:

```jsx
import { useTransactionModal } from "./data/TransactionModal.js";
```

## 4. TransactionModal.js — Logic

**Lokasi:** `components/main/transaksi/data/TransactionModal.js`

File ini berisi logic modal dalam bentuk custom hook:

```js
export function useTransactionModal({ onClose, onSave }) {
  // State dan fungsi modal
}
```

Tanggung jawab:

- Mengelola state formulir.
- Mengelola jenis transaksi.
- Menentukan kategori berdasarkan jenis transaksi.
- Mengelola nominal dan format Rupiah.
- Mengatur tanggal default.
- Mengelola judul dan catatan.
- Mengelola status `saving`.
- Mengelola pesan error.
- Mengunci scroll halaman ketika modal terbuka.
- Menutup modal melalui tombol Escape.
- Melakukan validasi awal.
- Mengubah jenis transaksi menjadi enum API.
- Memanggil callback `onSave`.

## 5. Pembagian Data Formulir

Formulir mengelola enam data utama:

| Field      | Tipe Data | Keterangan                                    |
| ---------- | --------- | --------------------------------------------- |
| `type`     | String    | Jenis transaksi: pemasukan atau pengeluaran.  |
| `amount`   | Number    | Nominal transaksi.                            |
| `category` | String    | Kategori transaksi.                           |
| `date`     | String    | Tanggal transaksi dengan format `YYYY-MM-DD`. |
| `title`    | String    | Nama atau judul transaksi.                    |
| `note`     | String    | Catatan tambahan, opsional.                   |

Jenis transaksi pada UI menggunakan nilai:

- `expense`
- `income`

Sebelum dikirim ke API, nilai dikonversi menjadi:

```js
type: type === "expense" ? "EXPENSE" : "INCOME";
```

Field `source` tidak digunakan.

## 6. Alur Kerja Modal

```mermaid
flowchart TD
    A["TransactionOverview.jsx"] --> B["Membuka modal"]
    B --> C["TransactionModal.jsx"]
    C --> D["useTransactionModal()"]
    D --> E["TransactionModal.js"]
    E --> F["State dan handler form"]
    F --> G["Pengguna mengisi formulir"]
    G --> H["handleSubmit()"]
    H --> I["Validasi awal"]
    I --> J["Membentuk transactionData"]
    J --> K["onSave(transactionData)"]
    K --> L["Kembali ke TransactionOverview"]
```

## 7. Integrasi dengan TransactionOverview

Komponen induk bertanggung jawab membuka modal dan menerima data yang dikirimkan.

Modal dipanggil dengan dua props:

- `onClose`: untuk menutup modal.
- `onSave`: untuk menyerahkan data transaksi ke komponen induk.

Contoh:

```jsx
<TransactionModal
  onClose={() => setIsModalOpen(false)}
  onSave={handleSaveTransaction}
/>
```

Ketika pengguna menekan tombol simpan, logic modal memanggil:

```js
await onSave?.(transactionData);
```

Komponen induk kemudian menjalankan `handleSaveTransaction()` untuk mengirim data ke API.

## 8. Bentuk Data yang Dikirim

Contoh payload yang dihasilkan modal:

```js
{
  type: "EXPENSE",
  title: "Makan siang",
  amount: 25000,
  category: "Makan & Minum",
  date: "2026-12-09",
  note: "Makan siang"
}
```

Modal tidak mengirim `userId`, karena identitas pengguna ditentukan oleh backend melalui session.

Modal juga tidak mengirim `source`.

## 9. Pembagian Tanggung Jawab

| Bagian    | File                         | Tanggung Jawab                                 |
| --------- | ---------------------------- | ---------------------------------------------- |
| UI        | `TransactionModal.jsx`       | Tampilan dan struktur formulir.                |
| Logic     | `data/TransactionModal.js`   | State, handler, validasi awal, dan submit.     |
| Integrasi | `TransactionOverview.jsx`    | Menerima data dan mengirim request API.        |
| Backend   | `app/api/transaksi/route.js` | Autentikasi, validasi server, dan penyimpanan. |

## 10. Prinsip Pengembangan

- Perubahan tampilan modal dilakukan di `TransactionModal.jsx`.
- Perubahan state dan handler dilakukan di `data/TransactionModal.js`.
- Perubahan request API dilakukan di `TransactionOverview.jsx`.
- Validasi backend tetap wajib dilakukan.
- Modal tidak bertanggung jawab terhadap operasi database.
- Jangan menambahkan `source` tanpa perubahan kebutuhan dan skema database yang disepakati.

## 11. Kesimpulan

Pemisahan modal transaksi membuat kode lebih terstruktur:

`TransactionModal.jsx → TransactionModal.js → TransactionOverview.jsx → API`

UI hanya bertanggung jawab menampilkan formulir, logic menangani pengolahan input, dan komponen induk menghubungkan modal dengan API.

Dengan struktur ini, pengembangan modal berikutnya dapat dilakukan tanpa mencampur tampilan dan logic dalam satu file.
