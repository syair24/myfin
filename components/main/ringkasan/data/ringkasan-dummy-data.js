import {
  Wallet,
  ArrowDownLeft,
  ArrowUpRight,
  Utensils,
  ShoppingBag,
  BriefcaseBusiness,
  CarFront,
  ShieldCheck,
  Plane,
} from "lucide-react";

// =====================================================
// DUMMY DATA 1: DASHBOARD STATISTICS
// Untuk: kartu Total Saldo, Pemasukan, Pengeluaran
// =====================================================
export const DASHBOARD_STATS_DUMMY_DATA = [
  {
    title: "Total saldo",
    amount: "Rp18.450.000",
    description: "Saldo dari semua dompet",
    icon: Wallet,
    type: "balance",
  },
  {
    title: "Pemasukan bulan ini",
    amount: "Rp12.500.000",
    description: "↑ 12,5% dari bulan lalu",
    icon: ArrowDownLeft,
    type: "income",
  },
  {
    title: "Pengeluaran bulan ini",
    amount: "Rp4.050.000",
    description: "↓ 8,2% dari bulan lalu",
    icon: ArrowUpRight,
    type: "expense",
  },
];

// =====================================================
// DUMMY DATA 2: CASHFLOW CHART
// Untuk: grafik Arus Kas (Pemasukan & Pengeluaran)
// Satuan angka: juta rupiah
// =====================================================
export const CASHFLOW_CHART_DUMMY_DATA = [
  { month: "Jun", income: 9, expense: 5.5 },
  { month: "Jul", income: 10.8, expense: 6.3 },
  { month: "Agu", income: 9.8, expense: 5.2 },
  { month: "Sep", income: 11.5, expense: 5.6 },
  { month: "Okt", income: 11.1, expense: 4.5 },
  { month: "Nov", income: 12.5, expense: 4.1 },
];

// =====================================================
// DUMMY DATA 3: BUDGET CATEGORIES
// Untuk: section Anggaran Bulanan dan progress kategori
// =====================================================
export const BUDGET_CATEGORIES_DUMMY_DATA = [
  {
    name: "Makan & minum",
    used: "Rp1,5 jt",
    total: "Rp2 jt",
    percentage: 75,
    color: "bg-emerald-600",
  },
  {
    name: "Belanja",
    used: "Rp850 rb",
    total: "Rp1,5 jt",
    percentage: 57,
    color: "bg-[#dfa18b]",
  },
  {
    name: "Transportasi",
    used: "Rp700 rb",
    total: "Rp1 jt",
    percentage: 70,
    color: "bg-[#9bbdb2]",
  },
];

// =====================================================
// DUMMY DATA 4: LATEST TRANSACTIONS
// Untuk: section Transaksi Terbaru
// =====================================================
export const LATEST_TRANSACTIONS_DUMMY_DATA = [
  {
    id: 1,
    title: "Makan siang",
    description: "Kopi Tuku",
    category: "Makan & minum",
    date: "28 Nov 2026",
    amount: "-Rp65.000",
    type: "expense",
    icon: Utensils,
  },
  {
    id: 2,
    title: "Belanja mingguan",
    description: "Supermarket",
    category: "Belanja",
    date: "27 Nov 2026",
    amount: "-Rp285.000",
    type: "expense",
    icon: ShoppingBag,
  },
  {
    id: 3,
    title: "Proyek freelance",
    description: "Desain website",
    category: "Pemasukan",
    date: "26 Nov 2026",
    amount: "+Rp2.500.000",
    type: "income",
    icon: BriefcaseBusiness,
  },
  {
    id: 4,
    title: "Transportasi online",
    description: "GoRide",
    category: "Transportasi",
    date: "26 Nov 2026",
    amount: "-Rp32.000",
    type: "expense",
    icon: CarFront,
  },
];

// =====================================================
// DUMMY DATA 5: SAVINGS TARGETS
// Untuk: section Target Tabungan
// =====================================================
export const SAVINGS_TARGETS_DUMMY_DATA = [
  {
    id: 1,
    title: "Dana darurat",
    saved: "Rp7.500.000",
    target: "Rp10.000.000",
    percentage: 75,
    icon: ShieldCheck,
    color: "emerald",
  },
  {
    id: 2,
    title: "Liburan akhir tahun",
    saved: "Rp2.400.000",
    target: "Rp8.000.000",
    percentage: 30,
    icon: Plane,
    color: "orange",
  },
];
