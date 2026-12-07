import {
  Wallet,
  ArrowDownLeft,
  ArrowUpRight,
  ShieldCheck,
  Plane,
  Laptop,
} from 'lucide-react';

// =====================================================
// DUMMY DATA 1: SAVINGS STATISTICS
// Untuk: kartu Total Terkumpul, Progres, Target Aktif
// =====================================================
export const SAVINGS_STATS_DUMMY_DATA = [
  {
    title: 'Total terkumpul',
    amount: 'Rp12.900.000',
    description: 'Dari total target Rp33.000.000',
    icon: Wallet,
    type: 'balance',
  },
  {
    title: 'Progres keseluruhan',
    amount: '39%',
    description: 'Selangkah lebih dekat ke impianmu',
    icon: ArrowDownLeft,
    type: 'progress',
  },
  {
    title: 'Target aktif',
    amount: '3 target',
    description: 'Terus tumbuh, satu setoran setiap waktu',
    icon: ArrowUpRight,
    type: 'active',
  },
];

// =====================================================
// DUMMY DATA 2: SAVINGS GOALS
// Untuk: kartu target tabungan (carousel geser kiri-kanan)
// percentage >= 50 memakai warna hijau, di bawahnya terracotta
// =====================================================
export const SAVINGS_GOALS_DUMMY_DATA = [
  {
    id: 1,
    title: 'Dana darurat',
    description: 'Untuk kebutuhan tak terduga',
    saved: 'Rp7.500.000',
    target: 'Rp10.000.000',
    remaining: 'Rp2.500.000',
    percentage: 75,
    icon: ShieldCheck,
  },
  {
    id: 2,
    title: 'Liburan akhir tahun',
    description: 'Waktu istirahat yang kamu impikan',
    saved: 'Rp2.400.000',
    target: 'Rp8.000.000',
    remaining: 'Rp5.600.000',
    percentage: 30,
    icon: Plane,
  },
  {
    id: 3,
    title: 'Beli laptop',
    description: 'Upgrade untuk bekerja lebih produktif',
    saved: 'Rp3.000.000',
    target: 'Rp15.000.000',
    remaining: 'Rp12.000.000',
    percentage: 20,
    icon: Laptop,
  },
];

// Warna kartu target berdasarkan progres
export const SAVINGS_GOAL_STYLES = {
  high: {
    icon: 'bg-emerald-50 text-primary',
    bar: 'bg-primary',
    text: 'text-primary',
  },
  low: {
    icon: 'bg-[#fbeee8] text-[#c0583c]',
    bar: 'bg-[#c96b50]',
    text: 'text-[#c0583c]',
  },
};

// Label pengurutan target
export const SAVINGS_SORT_LABEL = 'Progres tertinggi';

// =====================================================
// DUMMY DATA 3: SAVINGS HISTORY
// Untuk: tabel Riwayat Setoran
// =====================================================
export const SAVINGS_HISTORY_DUMMY_DATA = [
  {
    id: 1,
    goal: 'Dana darurat',
    date: '28 Nov 2026',
    amount: '+Rp500.000',
  },
  {
    id: 2,
    goal: 'Liburan akhir tahun',
    date: '25 Nov 2026',
    amount: '+Rp400.000',
  },
  {
    id: 3,
    goal: 'Dana darurat',
    date: '20 Nov 2026',
    amount: '+Rp1.000.000',
  },
];

// =====================================================
// DUMMY DATA 4: SAVINGS PLAN
// Untuk: kartu Rencana Menabung
// =====================================================
export const SAVINGS_PLAN_DUMMY_DATA = {
  monthlyTotal: 'Rp2.000.000',
  incomeNote: '16% dari pemasukan bulan ini',
  items: [
    { name: 'Dana darurat', amount: 'Rp1.000.000' },
    { name: 'Liburan akhir tahun', amount: 'Rp500.000' },
    { name: 'Beli laptop', amount: 'Rp500.000' },
  ],
};

// =====================================================
// DUMMY DATA 5: SAVINGS ENCOURAGEMENT
// Untuk: kartu Sedikit Lagi, Terus Lanjutkan
// =====================================================
export const SAVINGS_ENCOURAGEMENT_DUMMY_DATA = {
  highlightTitle: 'Dana darurat sudah 75%!',
  highlightDescription:
    'Tinggal Rp2.500.000 lagi untuk memberi rasa aman pada hari-hari tak terduga.',
  message: 'Konsisten lebih penting dari nominal besar.',
  footerMessage: 'Satu langkah kecil hari ini.',
};
