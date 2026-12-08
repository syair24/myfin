"use client";

import { useState } from "react";

import { Plus, Wallet, TrendingUp, TrendingDown } from "lucide-react";

import PeriodPicker from "@/components/main/PeriodPicker";
import TransactionModal from "./TransactionModal";

import useTransactionOverview from "./data/TransactionOverview";

// =====================================================
// HELPER: FORMAT RUPIAH
// =====================================================

function formatRupiah(value) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(Number(value) || 0);
}

// =====================================================
// SECTION: TRANSACTION OVERVIEW
// =====================================================

export default function TransactionOverview({
  selectedYear,
  setSelectedYear,
  selectedMonth,
  setSelectedMonth,
}) {
  // ===================================================
  // STATE MODAL
  // ===================================================

  const [isModalOpen, setIsModalOpen] = useState(false);

  // ===================================================
  // AMBIL LOGIC DARI CUSTOM HOOK
  // ===================================================

  const {
    availablePeriods,
    summary,
    isLoading,
    errorMessage,
    handleSaveTransaction,
    handleRetry,
  } = useTransactionOverview({
    selectedYear,
    selectedMonth,
  });

  // ===================================================
  // STATISTIK TRANSAKSI
  // ===================================================

  const statistics = [
    {
      title: "Total Saldo",
      amount: summary.balance,
      description: "Saldo berdasarkan periode terpilih",
      type: "balance",
      icon: Wallet,
    },
    {
      title: "Total Pemasukan",
      amount: summary.totalIncome,
      description: "Total pemasukan periode terpilih",
      type: "income",
      icon: TrendingUp,
    },
    {
      title: "Total Pengeluaran",
      amount: summary.totalExpense,
      description: "Total pengeluaran periode terpilih",
      type: "expense",
      icon: TrendingDown,
    },
  ];

  // ===================================================
  // RENDER UI
  // ===================================================

  return (
    <>
      <section className="w-full space-y-6">
        {/* TRANSACTION HEADER */}

        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div className="space-y-1">
            <h1 className="text-2xl font-bold tracking-tight text-primary md:text-3xl">
              Transaksi
            </h1>

            <p className="text-sm text-zinc-600">
              Semua pemasukan dan pengeluaran, tercatat lebih rapi.
            </p>
          </div>

          {/* HEADER ACTIONS */}

          <div className="flex flex-wrap items-center gap-3">
            {/* FILTER PERIODE */}

            <PeriodPicker
              selectedYear={selectedYear}
              selectedMonth={selectedMonth}
              availablePeriods={availablePeriods}
              onYearChange={setSelectedYear}
              onMonthChange={setSelectedMonth}
            />

            {/* ADD TRANSACTION */}

            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="flex h-10 cursor-pointer items-center gap-2 rounded-xl bg-primary px-4 text-sm font-medium text-white transition hover:bg-primary-hover"
            >
              <Plus size={18} />
              <span>Tambah transaksi</span>
            </button>
          </div>
        </div>

        {/* TRANSACTION STATISTICS */}

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {statistics.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.type}
                className={`flex min-h-34 flex-col justify-between rounded-2xl border p-5 transition ${
                  item.type === "balance"
                    ? "border-primary bg-primary text-white"
                    : "border-zinc-200 bg-white text-primary"
                }`}
              >
                <div className="flex items-center justify-between">
                  <p
                    className={`text-sm ${
                      item.type === "balance"
                        ? "text-emerald-100/80"
                        : "text-zinc-500"
                    }`}
                  >
                    {item.title}
                  </p>

                  <div
                    className={`flex h-9 w-9 items-center justify-center rounded-xl ${
                      item.type === "balance"
                        ? "bg-white/10 text-emerald-100"
                        : item.type === "income"
                          ? "bg-emerald-50 text-primary"
                          : "bg-orange-50 text-orange-600"
                    }`}
                  >
                    <Icon size={19} strokeWidth={2} />
                  </div>
                </div>

                <h2 className="text-2xl font-bold tracking-tight md:text-3xl">
                  {isLoading ? "Memuat..." : formatRupiah(item.amount)}
                </h2>

                <p
                  className={`text-xs ${
                    item.type === "balance"
                      ? "text-emerald-100/70"
                      : "text-zinc-500"
                  }`}
                >
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* ERROR GET */}

        {!isLoading && errorMessage && (
          <div className="space-y-2">
            <p className="text-sm text-red-500">{errorMessage}</p>

            <button
              type="button"
              onClick={handleRetry}
              className="text-sm font-medium text-primary hover:underline"
            >
              Coba lagi
            </button>
          </div>
        )}
      </section>

      {/* ADD TRANSACTION MODAL */}

      {isModalOpen && (
        <TransactionModal
          onClose={() => setIsModalOpen(false)}
          onSave={handleSaveTransaction}
        />
      )}
    </>
  );
}
