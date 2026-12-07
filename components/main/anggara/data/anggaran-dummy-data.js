import {
  Wallet,
  ArrowDownLeft,
  ArrowUpRight,
  Utensils,
  ShoppingBag,
  CarFront,
  LayoutGrid,
} from "lucide-react";

// =====================================================
// DUMMY DATA 1: BUDGET STATISTICS
// Untuk: kartu Total Anggaran, Terpakai, Sisa Anggaran
// =====================================================
export const BUDGET_STATS_DUMMY_DATA = [
  {
    title: "Total anggaran",
    amount: "Rp6.000.000",
    description: "Dialokasikan untuk 5 kategori",
    icon: Wallet,
    type: "balance",
  },
  {
    title: "Terpakai bulan ini",
    amount: "Rp4.050.000",
    description: "67,5% dari total anggaran",
    icon: ArrowDownLeft,
    type: "used",
  },
  {
    title: "Sisa anggaran",
    amount: "Rp1.950.000",
    description: "32,5% masih tersedia",
    icon: ArrowUpRight,
    type: "remaining",
  },
];

// =====================================================
// DUMMY DATA 2: BUDGET CATEGORIES
// Untuk: tabel Anggaran per Kategori
// status: "safe" = Masih aman, "warning" = Hampir batas
// =====================================================
export const BUDGET_CATEGORIES_DUMMY_DATA = [
  {
    id: 1,
    name: "Makan & minum",
    used: "Rp1.500.000",
    total: "Rp2.000.000",
    remaining: "Rp500.000",
    percentage: 75,
    status: "safe",
    icon: Utensils,
  },
  {
    id: 2,
    name: "Belanja",
    used: "Rp850.000",
    total: "Rp1.500.000",
    remaining: "Rp650.000",
    percentage: 56.7,
    status: "safe",
    icon: ShoppingBag,
  },
  {
    id: 3,
    name: "Transportasi",
    used: "Rp700.000",
    total: "Rp1.000.000",
    remaining: "Rp300.000",
    percentage: 70,
    status: "safe",
    icon: CarFront,
  },
  {
    id: 4,
    name: "Kebutuhan rumah",
    used: "Rp600.000",
    total: "Rp750.000",
    remaining: "Rp150.000",
    percentage: 80,
    status: "warning",
    icon: Wallet,
  },
  {
    id: 5,
    name: "Lainnya",
    used: "Rp400.000",
    total: "Rp750.000",
    remaining: "Rp350.000",
    percentage: 53.3,
    status: "safe",
    icon: LayoutGrid,
  },
];

// Total alokasi semua kategori
export const BUDGET_TOTAL_ALLOCATION = "Rp6.000.000";

// Label & warna per status kategori
export const BUDGET_STATUS_STYLES = {
  safe: {
    label: "Masih aman",
    chip: "bg-[#edf5f1] text-primary",
    bar: "bg-primary",
    icon: "bg-emerald-50 text-primary",
  },
  warning: {
    label: "Hampir batas",
    chip: "bg-[#fbeee8] text-[#c0583c]",
    bar: "bg-[#c96b50]",
    icon: "bg-[#fbeee8] text-[#c0583c]",
  },
};

// =====================================================
// DUMMY DATA 3: BUDGET USAGE SUMMARY
// Untuk: kartu Pemakaian Anggaran
// =====================================================
export const BUDGET_USAGE_DUMMY_DATA = {
  period: "November 2026",
  percentage: 67.5,
  statusLabel: "Masih aman",
  used: "Rp4.050.000",
  available: "Rp1.950.000",
  incomeAllocation: 48,
  incomeAllocationNote: "Rp6.000.000 dari Rp12.500.000",
};

// =====================================================
// DUMMY DATA 4: BUDGET NOTES
// Untuk: kartu Catatan Anggaran
// =====================================================
export const BUDGET_NOTES_DUMMY_DATA = {
  warning: {
    title: "Perhatikan kebutuhan rumah",
    description:
      "Sudah terpakai 80% dari batas kategori. Sisa Rp150.000 untuk bulan ini.",
  },
  saving: {
    title: "Pengeluaran lebih hemat",
    value: "8,2%",
    description: "lebih rendah dibanding bulan lalu",
  },
  footerMessage: "Pertahankan kebiasaan baikmu.",
};
