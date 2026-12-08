# Dokumentasi MenuList MyFin

## 1. Tujuan

`MenuList` digunakan untuk menampilkan menu aksi pada setiap transaksi. Menu ini menyediakan fitur:

- **Edit:** Mengubah informasi transaksi.
- **Hapus:** Menghapus transaksi dari database.
- **Dropdown:** Menampilkan pilihan aksi pada setiap baris transaksi.
- **Modal Edit:** Menampilkan form untuk memperbarui transaksi.

Kode dipisahkan menjadi dua bagian agar UI dan logic lebih mudah dikelola.

## 2. Struktur Folder

```text
components/
└── main/
    └── transaksi/
        ├── MenuList.jsx
        └── data/
            └── MenuList.js
```

## 3. Pembagian Tanggung Jawab

### A. MenuList.jsx

**Lokasi:** `components/main/transaksi/MenuList.jsx`

File ini bertanggung jawab untuk mengatur tampilan UI.

Tanggung jawab:

- Menampilkan tombol menu aksi.
- Menampilkan dropdown Edit dan Hapus.
- Menampilkan modal edit transaksi.
- Menampilkan form jenis transaksi.
- Menampilkan input nominal.
- Menampilkan input kategori dan tanggal.
- Menampilkan input nama transaksi.
- Menampilkan input catatan.
- Menampilkan pesan error.
- Menampilkan status proses penyimpanan.

File ini mengambil state dan fungsi dari custom hook `useMenuList`.

### B. MenuList.js

**Lokasi:** `components/main/transaksi/data/MenuList.js`

File ini bertanggung jawab untuk mengelola logic dan state.

Tanggung jawab:

- Normalisasi jenis transaksi.
- Mengelola state dropdown.
- Mengatur posisi dropdown.
- Menangani klik di luar dropdown.
- Mengelola state modal edit.
- Mengelola seluruh state form.
- Menangani perubahan jenis transaksi.
- Menangani proses update transaksi.
- Menangani proses delete transaksi.
- Mengelola status loading dan pesan error.

File ini menggunakan custom hook:

```jsx
useMenuList();
```

## 4. Integrasi API

MenuList menggunakan endpoint:

```text
/api/transaksi
```

### A. Update Transaksi

Method:

```http
PUT /api/transaksi
```

Data yang dikirim:

```json
{
  "id": "transaction_id",
  "type": "EXPENSE",
  "title": "Makan siang",
  "amount": "25000",
  "category": "Makanan",
  "date": "2026-12-09",
  "note": "Makan siang"
}
```

Fungsi yang digunakan:

```jsx
handleSubmit();
```

### B. Delete Transaksi

Method:

```http
DELETE /api/transaksi
```

Data yang dikirim:

```json
{
  "id": "transaction_id"
}
```

Fungsi yang digunakan:

```jsx
handleDelete();
```

Sebelum transaksi dihapus, aplikasi meminta konfirmasi kepada pengguna.

## 5. Cara Penggunaan

Import komponen:

```jsx
import MenuList from "./MenuList";
```

Gunakan di dalam daftar transaksi:

```jsx
<MenuList
  item={item}
  openActionId={openActionId}
  setOpenActionId={setOpenActionId}
/>
```

`openActionId` dan `setOpenActionId` digunakan oleh komponen induk untuk mengatur dropdown yang sedang terbuka.

## 6. Alur Kerja

### Edit Transaksi

1. Pengguna membuka dropdown transaksi.
2. Pengguna memilih Edit.
3. Modal edit ditampilkan.
4. Form diisi dengan data transaksi sebelumnya.
5. Pengguna mengubah informasi transaksi.
6. Aplikasi mengirim request PUT ke API.
7. Jika berhasil, halaman dimuat ulang untuk mengambil data terbaru.

### Hapus Transaksi

1. Pengguna membuka dropdown transaksi.
2. Pengguna memilih Hapus.
3. Aplikasi meminta konfirmasi penghapusan.
4. Jika dikonfirmasi, aplikasi mengirim request DELETE.
5. API memproses penghapusan transaksi.
6. Jika berhasil, halaman dimuat ulang.

## 7. Keuntungan Pemisahan

- UI dan logic tidak tercampur.
- Komponen lebih mudah dibaca.
- Logic dapat dikembangkan secara terpisah.
- Pengelolaan state lebih terstruktur.
- Lebih mudah melakukan debugging dan maintenance.

---

**Kesimpulan:** `MenuList.jsx` berfungsi sebagai presentation layer, sedangkan `data/MenuList.js` berfungsi sebagai logic layer untuk mengelola seluruh interaksi menu transaksi MyFin.
