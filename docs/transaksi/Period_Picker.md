# Dokumentasi PeriodPicker — MyFin

## 1. Tujuan

`PeriodPicker` adalah komponen untuk memilih periode transaksi berdasarkan tahun dan bulan.

Komponen ini digunakan sebagai filter bersama pada halaman Transaksi, sehingga perubahan periode dapat memengaruhi:

- Ringkasan transaksi pada `TransactionOverview`.
- Daftar transaksi pada `TransactionList`.
- Statistik pemasukan dan pengeluaran.
- Data transaksi yang ditampilkan berdasarkan periode terpilih.

`PeriodPicker` hanya bertanggung jawab terhadap tampilan dan interaksi pemilihan periode. Pengelolaan state dan proses filtering dilakukan oleh komponen induk dan komponen yang menggunakannya.

## 2. Lokasi File

```text
components/
└── main/
    ├── PeriodPicker.jsx
    └── transaksi/
        ├── TransaksiRender.jsx
        ├── TransactionOverview.jsx
        ├── TransactionList.jsx
        └── data/
            └── TransactionList.js
```

## 3. Konsep Kerja

Alur kerja PeriodPicker:

1. Pengguna memilih tahun atau bulan.
2. `PeriodPicker` menjalankan callback `onYearChange` atau `onMonthChange`.
3. State periode diperbarui di `TransaksiRender`.
4. Nilai periode dikirim melalui props ke `TransactionOverview` dan `TransactionList`.
5. Kedua komponen menyesuaikan data berdasarkan periode yang dipilih.

Dengan pendekatan ini, kedua section menggunakan satu sumber state yang sama (_shared state_).

## 4. Props

| Props              | Tipe     | Fungsi                               |
| ------------------ | -------- | ------------------------------------ |
| `selectedYear`     | String   | Tahun yang sedang dipilih            |
| `selectedMonth`    | String   | Bulan yang sedang dipilih            |
| `availablePeriods` | Array    | Daftar tahun dan bulan yang tersedia |
| `onYearChange`     | Function | Callback ketika tahun berubah        |
| `onMonthChange`    | Function | Callback ketika bulan berubah        |

### Nilai khusus

Nilai `"ALL"` digunakan untuk menunjukkan bahwa seluruh periode dipilih.

Contoh:

```js
selectedYear = "ALL";
selectedMonth = "ALL";
```

Artinya, filter tidak dibatasi pada tahun atau bulan tertentu.

## 5. Format availablePeriods

`availablePeriods` berisi daftar tahun beserta bulan yang memiliki transaksi.

Contoh:

```js
const availablePeriods = [
  {
    year: 2027,
    months: [12, 11, 10],
  },
  {
    year: 2026,
    months: [12],
  },
];
```

Keterangan:

- `year`: tahun yang tersedia.
- `months`: daftar nomor bulan yang memiliki transaksi.
- Nomor bulan menggunakan angka 1–12.
- Daftar ini digunakan untuk menentukan pilihan periode yang tersedia pada picker.

## 6. Pengelolaan State

State periode diletakkan pada `TransaksiRender.jsx`, bukan di dalam `PeriodPicker`.

Contoh:

```jsx
"use client";

import { useState } from "react";

import TransactionOverview from "./TransactionOverview";
import TransactionList from "./TransactionList";

export default function TransaksiRender() {
  const [selectedYear, setSelectedYear] = useState("ALL");
  const [selectedMonth, setSelectedMonth] = useState("ALL");

  return (
    <div className="min-h-screen bg-background p-4 md:p-6">
      <TransactionOverview
        selectedYear={selectedYear}
        selectedMonth={selectedMonth}
        setSelectedYear={setSelectedYear}
        setSelectedMonth={setSelectedMonth}
      />

      <TransactionList
        selectedYear={selectedYear}
        selectedMonth={selectedMonth}
      />
    </div>
  );
}
```

## 7. Penggunaan pada TransactionOverview

`TransactionOverview` menerima state periode dari komponen induk.

```jsx
export default function TransactionOverview({
  selectedYear,
  selectedMonth,
  setSelectedYear,
  setSelectedMonth,
}) {
  // Logika pengambilan dan filtering transaksi

  return (
    <PeriodPicker
      selectedYear={selectedYear}
      selectedMonth={selectedMonth}
      availablePeriods={availablePeriods}
      onYearChange={setSelectedYear}
      onMonthChange={setSelectedMonth}
    />
  );
}
```

Komponen ini bertanggung jawab menampilkan ringkasan transaksi berdasarkan periode yang sedang dipilih.

## 8. Penggunaan pada TransactionList

`TransactionList` menerima periode yang sama:

```jsx
export default function TransactionList({ selectedYear, selectedMonth }) {
  const transactionData = useTransactionList({
    selectedYear,
    selectedMonth,
  });

  // Tampilan daftar transaksi
}
```

Filtering daftar transaksi dilakukan melalui custom hook `useTransactionList`.

## 9. Aturan Perubahan Periode

| Aksi pengguna       | Hasil                                                 |
| ------------------- | ----------------------------------------------------- |
| Memilih tahun       | Tahun diperbarui dan bulan direset ke `"ALL"`         |
| Memilih bulan       | Bulan diperbarui sesuai pilihan                       |
| Memilih semua tahun | Data tidak dibatasi tahun                             |
| Memilih semua bulan | Data tidak dibatasi bulan                             |
| Mengganti periode   | Ringkasan dan daftar transaksi mengikuti periode baru |

## 10. Pembagian Tanggung Jawab

| Komponen                  | Tanggung jawab                                           |
| ------------------------- | -------------------------------------------------------- |
| `PeriodPicker.jsx`        | UI dan interaksi pemilihan periode                       |
| `TransaksiRender.jsx`     | Menyimpan shared state periode                           |
| `TransactionOverview.jsx` | Menghitung dan menampilkan ringkasan berdasarkan periode |
| `TransactionList.jsx`     | Menampilkan daftar transaksi berdasarkan periode         |
| `TransactionList.js`      | Mengelola filtering, pencarian, sorting, dan pagination  |

## 11. Prinsip Arsitektur

- `PeriodPicker` tidak mengambil data transaksi dari API.
- `PeriodPicker` tidak mengelola state periode secara mandiri.
- State periode disimpan pada komponen induk.
- Komponen yang membutuhkan filter menerima periode melalui props.
- Perubahan periode tidak perlu membuat state filter terpisah pada setiap section.

Dengan struktur ini, `PeriodPicker` dapat digunakan kembali pada halaman lain yang membutuhkan pemilihan periode, tanpa harus memindahkan logika transaksi ke dalam komponen picker.
