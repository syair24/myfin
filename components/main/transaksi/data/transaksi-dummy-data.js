import {
  Wallet,
  ArrowDownLeft,
  ArrowUpRight,
  Utensils,
  ShoppingBag,
  BriefcaseBusiness,
  CarFront,
  Receipt,
  HeartPulse,
} from "lucide-react";

// =====================================================
// DUMMY DATA 1: TRANSACTION STATISTICS
// Untuk: kartu Arus Kas Bersih, Pemasukan, Pengeluaran
// =====================================================
export const TRANSACTION_STATS_DUMMY_DATA = [
  {
    title: "Arus kas bersih",
    amount: "Rp8.450.000",
    description: "Pemasukan dikurangi pengeluaran",
    icon: Wallet,
    type: "balance",
  },
  {
    title: "Pemasukan bulan ini",
    amount: "Rp12.500.000",
    description: "12,5% dari bulan lalu",
    trend: "up",
    icon: ArrowDownLeft,
    type: "income",
  },
  {
    title: "Pengeluaran bulan ini",
    amount: "Rp4.050.000",
    description: "8,2% dari bulan lalu",
    trend: "down",
    icon: ArrowUpRight,
    type: "expense",
  },
];

// =====================================================
// DUMMY DATA 2: TRANSACTION LIST
// Untuk: tabel daftar transaksi (tab, filter, pagination)
// date memakai format YYYY-MM-DD, amount dalam rupiah
// =====================================================
export const TRANSACTION_LIST_DUMMY_DATA = [
  {
    id: 1,
    title: "Makan siang",
    note: "Kopi Tuku",
    category: "Makan & minum",
    date: "2026-11-28",
    amount: 65000,
    type: "expense",
  },
  {
    id: 2,
    title: "Belanja mingguan",
    note: "Supermarket",
    category: "Belanja",
    date: "2026-11-27",
    amount: 285000,
    type: "expense",
  },
  {
    id: 3,
    title: "Proyek freelance",
    note: "Desain website",
    category: "Pemasukan",
    date: "2026-11-26",
    amount: 2500000,
    type: "income",
  },
  {
    id: 4,
    title: "Transportasi online",
    note: "GoRide",
    category: "Transportasi",
    date: "2026-11-26",
    amount: 32000,
    type: "expense",
  },
  {
    id: 5,
    title: "Makan malam",
    note: "Warung favorit",
    category: "Makan & minum",
    date: "2026-11-25",
    amount: 48000,
    type: "expense",
  },
  {
    id: 6,
    title: "Belanja kebutuhan rumah",
    note: "Perlengkapan kebersihan",
    category: "Kebutuhan rumah",
    date: "2026-11-24",
    amount: 175000,
    type: "expense",
  },
  {
    id: 7,
    title: "Isi bensin",
    note: "Pertamina",
    category: "Transportasi",
    date: "2026-11-23",
    amount: 100000,
    type: "expense",
  },
  {
    id: 8,
    title: "Bonus proyek",
    note: "Revisi desain tambahan",
    category: "Pemasukan",
    date: "2026-11-22",
    amount: 1000000,
    type: "income",
  },
  {
    id: 9,
    title: "Sarapan",
    note: "Bubur ayam",
    category: "Makan & minum",
    date: "2026-11-21",
    amount: 22000,
    type: "expense",
  },
  {
    id: 10,
    title: "Tagihan listrik",
    note: "Token PLN",
    category: "Tagihan",
    date: "2026-11-20",
    amount: 200000,
    type: "expense",
  },
  {
    id: 11,
    title: "Kopi sore",
    note: "Kopi Kenangan",
    category: "Makan & minum",
    date: "2026-11-19",
    amount: 28000,
    type: "expense",
  },
  {
    id: 12,
    title: "Parkir",
    note: "Mal kota",
    category: "Transportasi",
    date: "2026-11-18",
    amount: 10000,
    type: "expense",
  },
  {
    id: 13,
    title: "Belanja sayur",
    note: "Pasar pagi",
    category: "Belanja",
    date: "2026-11-17",
    amount: 85000,
    type: "expense",
  },
  {
    id: 14,
    title: "Obat flu",
    note: "Apotek",
    category: "Kesehatan",
    date: "2026-11-16",
    amount: 54000,
    type: "expense",
  },
  {
    id: 15,
    title: "Makan siang",
    note: "Warteg",
    category: "Makan & minum",
    date: "2026-11-15",
    amount: 30000,
    type: "expense",
  },
  {
    id: 16,
    title: "Langganan internet",
    note: "Wifi bulanan",
    category: "Tagihan",
    date: "2026-11-14",
    amount: 350000,
    type: "expense",
  },
  {
    id: 17,
    title: "Ojek online",
    note: "GoRide",
    category: "Transportasi",
    date: "2026-11-13",
    amount: 27000,
    type: "expense",
  },
  {
    id: 18,
    title: "Jual barang bekas",
    note: "Monitor lama",
    category: "Pemasukan",
    date: "2026-11-12",
    amount: 650000,
    type: "income",
  },
  {
    id: 19,
    title: "Belanja bulanan",
    note: "Supermarket",
    category: "Belanja",
    date: "2026-11-11",
    amount: 420000,
    type: "expense",
  },
  {
    id: 20,
    title: "Makan malam",
    note: "Sate Pak Kumis",
    category: "Makan & minum",
    date: "2026-11-10",
    amount: 62000,
    type: "expense",
  },
  {
    id: 21,
    title: "Perbaikan keran",
    note: "Tukang ledeng",
    category: "Kebutuhan rumah",
    date: "2026-11-09",
    amount: 75000,
    type: "expense",
  },
  {
    id: 22,
    title: "Isi bensin",
    note: "Pertamina",
    category: "Transportasi",
    date: "2026-11-08",
    amount: 100000,
    type: "expense",
  },
  {
    id: 23,
    title: "Vitamin",
    note: "Apotek",
    category: "Kesehatan",
    date: "2026-11-07",
    amount: 90000,
    type: "expense",
  },
  {
    id: 24,
    title: "Makan siang",
    note: "Nasi padang",
    category: "Makan & minum",
    date: "2026-11-06",
    amount: 38000,
    type: "expense",
  },
];

// =====================================================
// KONSTANTA TABEL TRANSAKSI
// =====================================================

// Ikon per kategori transaksi
export const CATEGORY_ICONS = {
  "Makan & minum": Utensils,
  Belanja: ShoppingBag,
  "Kebutuhan rumah": ShoppingBag,
  Transportasi: CarFront,
  Tagihan: Receipt,
  Kesehatan: HeartPulse,
  Pemasukan: BriefcaseBusiness,
};

// Tab filter jenis transaksi
export const TRANSACTION_TABS = [
  { key: "all", label: "Semua" },
  { key: "income", label: "Pemasukan" },
  { key: "expense", label: "Pengeluaran" },
];

// Opsi pengurutan
export const SORT_OPTIONS = [
  { value: "newest", label: "Terbaru" },
  { value: "oldest", label: "Terlama" },
  { value: "highest", label: "Jumlah terbesar" },
  { value: "lowest", label: "Jumlah terkecil" },
];

// Jumlah baris per halaman
export const PAGE_SIZE = 8;
