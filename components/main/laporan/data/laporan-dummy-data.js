import { Wallet, ArrowDownLeft, ArrowUpRight } from 'lucide-react';

// =====================================================
// DUMMY DATA 1: REPORT STATISTICS
// Untuk: kartu Arus Kas Bersih, Pemasukan, Pengeluaran
// =====================================================
export const REPORT_STATS_DUMMY_DATA = [
  {
    title: 'Arus kas bersih',
    amount: 'Rp8.450.000',
    description: 'Pemasukan dikurangi pengeluaran',
    icon: Wallet,
    type: 'balance',
  },
  {
    title: 'Total pemasukan',
    amount: 'Rp12.500.000',
    description: '12,5% dari bulan lalu',
    trend: 'up',
    icon: ArrowDownLeft,
    type: 'income',
  },
  {
    title: 'Total pengeluaran',
    amount: 'Rp4.050.000',
    description: '8,2% dari bulan lalu',
    trend: 'down',
    icon: ArrowUpRight,
    type: 'expense',
  },
];

// =====================================================
// DUMMY DATA 2: CASHFLOW CHART
// Untuk: grafik Arus Kas (Pemasukan & Pengeluaran)
// Satuan angka: juta rupiah
// =====================================================
export const CASHFLOW_CHART_DUMMY_DATA = [
  { month: 'Jun', income: 9, expense: 5.5 },
  { month: 'Jul', income: 10.8, expense: 6.3 },
  { month: 'Agu', income: 9.8, expense: 5.2 },
  { month: 'Sep', income: 11.5, expense: 5.6 },
  { month: 'Okt', income: 11.1, expense: 4.5 },
  { month: 'Nov', income: 12.5, expense: 4.1 },
];

// Opsi periode grafik arus kas
export const CASHFLOW_PERIOD_OPTIONS = ['6 bulan', '5 bulan', '3 bulan'];

// =====================================================
// DUMMY DATA 3: EXPENSE BY CATEGORY
// Untuk: kartu Pengeluaran per Kategori
// percentage = porsi dari total pengeluaran bulan ini
// =====================================================
export const EXPENSE_CATEGORY_DUMMY_DATA = {
  period: 'November 2026',
  total: 'Rp4.050.000',
  items: [
    {
      name: 'Makan & minum',
      amount: 'Rp1.500.000',
      percentage: 37,
      color: 'bg-primary',
    },
    {
      name: 'Belanja',
      amount: 'Rp850.000',
      percentage: 21,
      color: 'bg-[#4aa58c]',
    },
    {
      name: 'Transportasi',
      amount: 'Rp700.000',
      percentage: 17.3,
      color: 'bg-[#8fc5b4]',
    },
    {
      name: 'Kebutuhan rumah',
      amount: 'Rp600.000',
      percentage: 14.8,
      color: 'bg-[#d9806a]',
    },
    {
      name: 'Lainnya',
      amount: 'Rp400.000',
      percentage: 9.9,
      color: 'bg-[#b9d3ca]',
    },
  ],
};

// =====================================================
// DUMMY DATA 4: REPORT SUMMARY
// Untuk: tabel Ringkasan Periode
// type: "positive" = hijau, "negative" = terracotta
// =====================================================
export const REPORT_SUMMARY_DUMMY_DATA = {
  title: 'Ringkasan November',
  description: 'Gambaran keuanganmu dalam satu periode.',
  rows: [
    {
      id: 1,
      label: 'Pemasukan',
      amount: 'Rp12.500.000',
      percentage: '100%',
      type: 'positive',
    },
    {
      id: 2,
      label: 'Pengeluaran',
      amount: 'Rp4.050.000',
      percentage: '32,4%',
      type: 'negative',
    },
    {
      id: 3,
      label: 'Arus kas bersih',
      amount: 'Rp8.450.000',
      percentage: '67,6%',
      type: 'positive',
    },
  ],
  note: 'Arus kas bersih positif. Pertahankan pengeluaran di bawah pemasukan.',
};

// =====================================================
// DUMMY DATA 5: REPORT INSIGHT
// Untuk: kartu Insight Keuangan
// =====================================================
export const REPORT_INSIGHT_DUMMY_DATA = {
  saving: {
    value: '8,2% lebih hemat',
    description:
      'Pengeluaran turun dibanding bulan lalu. Kebiasaan kecilmu mulai terasa.',
  },
  topCategory: {
    label: 'Kategori terbesar',
    name: 'Makan & minum',
    percentage: '37%',
  },
  tip: 'Coba rencanakan menu mingguan untuk menjaga pengeluaran tetap terkendali.',
};
