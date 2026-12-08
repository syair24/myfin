# MyFin – Smooth Scroll Documentation

## 1. Tujuan

Sistem SmoothScroll digunakan untuk memberikan efek scrolling yang halus dan konsisten di seluruh aplikasi MyFin menggunakan library **Lenis**.

Area yang didukung:

- Main content
- Sidebar
- Modal
- Nested scroll container lainnya

## 2. Struktur File

```text
components/
├── SmoothScroll.jsx
├── useNestedLenis.js
└── main/
    └── navigasi/
        ├── NavigasiLayout.jsx
        ├── navbar/
        │   └── Navbar.jsx
        └── sidebar/
            └── Sidebar.jsx

app/
├── layout.jsx
└── (main)/
    └── layout.jsx
```

## 3. Komponen dan Fungsinya

### SmoothScroll.jsx

Berfungsi sebagai konfigurasi utama Lenis untuk seluruh aplikasi.

- Mengaktifkan Lenis pada root halaman.
- Mengatur kecepatan dan kehalusan scrolling.
- Menyediakan konfigurasi global untuk aplikasi.

Komponen ini hanya dipasang satu kali di `app/layout.jsx`.

### useNestedLenis.js

Berfungsi sebagai hook untuk mengaktifkan Lenis pada elemen yang memiliki scroll sendiri.

Digunakan pada:

- Sidebar
- Modal
- Nested scroll container lainnya

Hook menerima dua parameter:

- `wrapperRef`: elemen yang memiliki overflow scroll.
- `contentRef`: elemen yang membungkus konten di dalamnya.

Setiap area scroll independen membutuhkan instance Lenis sendiri.

### Sidebar.jsx

Berfungsi sebagai navigasi utama aplikasi.

- Memiliki scroll independen.
- Menggunakan `useNestedLenis`.
- Mendukung tampilan desktop dan mobile.
- Mengatur animasi buka dan tutup sidebar.

### NavigasiLayout.jsx

Berfungsi mengatur struktur navigasi aplikasi.

- Mengatur posisi Navbar.
- Mengatur buka dan tutup Sidebar.
- Mengatur tampilan responsif.
- Tidak membuat instance Lenis baru.

### Modal

Modal yang memiliki konten panjang dapat menggunakan `useNestedLenis` agar scrolling di dalam modal juga halus.

## 4. Integrasi Root Layout

`app/layout.jsx` memasang SmoothScroll sebagai pembungkus seluruh aplikasi.

```jsx
<body>
  <SmoothScroll>{children}</SmoothScroll>
</body>
```

Jangan memasang SmoothScroll kembali di `MainLayout` atau `NavigasiLayout`.

## 5. Cara Menggunakan pada Komponen Baru

Jika membuat komponen dengan area scroll independen, gunakan pola berikut:

```jsx
"use client";

import { useRef } from "react";
import useNestedLenis from "@/components/useNestedLenis";

export default function ScrollContainer({ children }) {
  const wrapperRef = useRef(null);
  const contentRef = useRef(null);

  useNestedLenis(wrapperRef, contentRef);

  return (
    <div
      ref={wrapperRef}
      data-lenis-nested
      className="max-h-96 overflow-y-auto overscroll-contain"
    >
      <div ref={contentRef}>{children}</div>
    </div>
  );
}
```

## 6. Aturan Penggunaan

1. SmoothScroll hanya dipasang satu kali di root layout.
2. Jangan membuat instance Lenis tambahan secara manual di halaman.
3. Gunakan `useNestedLenis` untuk setiap area scroll independen.
4. Jangan gunakan `data-lenis-prevent` pada elemen yang sudah memakai `useNestedLenis`.
5. Pastikan wrapper memiliki `overflow-y-auto` dan batas tinggi yang sesuai.
6. Panggil `useNestedLenis` hanya pada Client Component.

## 7. Kesimpulan

Sistem SmoothScroll MyFin menggunakan satu konfigurasi global dan satu hook bersama untuk mengelola seluruh kebutuhan scrolling.

- Root Lenis: scrolling halaman utama.
- Nested Lenis: scrolling Sidebar, modal, dan elemen independen.
- NavigasiLayout: mengatur layout tanpa membuat Lenis baru.

Tujuannya adalah menjaga pengalaman scrolling tetap konsisten, terstruktur, dan mudah dikembangkan.
