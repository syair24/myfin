"use client";

import { useState, useEffect, useCallback } from "react";

import {
  CalendarDays,
  ChevronDown,
  Plus,
  Wallet,
  TrendingUp,
  TrendingDown,
} from "lucide-react";

import TransactionModal from "./TransactionModal";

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
// SECTION 1: TRANSACTION OVERVIEW
// =====================================================

export default function TransactionOverview() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  // =====================================================
  // STATE DATA TRANSAKSI
  // =====================================================

  const [summary, setSummary] = useState({
    totalIncome: 0,
    totalExpense: 0,
    balance: 0,
  });

  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  // =====================================================
  // GET TRANSACTIONS
  // Mengambil statistik dari API
  // =====================================================

  const loadTransactions = useCallback(async (signal) => {
    try {
      const response = await fetch("/api/transaksi", {
        method: "GET",
        cache: "no-store",
        signal,
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Gagal mengambil data transaksi.");
      }

      // Jangan update state jika request sudah dibatalkan
      if (signal?.aborted) return;

      // Update statistik
      setSummary(result.data.summary);
      setErrorMessage("");
    } catch (error) {
      if (error.name === "AbortError") return;

      console.error("GET transaksi error:", error);

      setErrorMessage(
        error.message || "Terjadi kesalahan saat mengambil transaksi.",
      );
    } finally {
      if (!signal?.aborted) {
        setIsLoading(false);
      }
    }
  }, []);

  // =====================================================
  // LOAD DATA SAAT HALAMAN DIBUKA
  // =====================================================

  useEffect(() => {
    const controller = new AbortController();

    const timer = setTimeout(() => {
      loadTransactions(controller.signal);
    }, 0);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [loadTransactions]);

  // =====================================================
  // POST TRANSACTION
  // Simpan dan sinkronkan data
  // =====================================================

  async function handleSaveTransaction(data) {
    const response = await fetch("/api/transaksi", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    const result = await response.json();

    if (!response.ok || !result.success) {
      throw new Error(result.message || "Gagal menyimpan transaksi.");
    }

    // 1. Refresh statistik
    await loadTransactions();

    // 2. Refresh daftar transaksi
    window.dispatchEvent(new Event("myfin:transactions-updated"));
  }

  // =====================================================
  // STATISTIK TRANSAKSI
  // =====================================================

  const statistics = [
    {
      title: "Total Saldo",
      amount: summary.balance,
      description: "Saldo dari seluruh transaksi",
      type: "balance",
      icon: Wallet,
    },
    {
      title: "Total Pemasukan",
      amount: summary.totalIncome,
      description: "Akumulasi seluruh pemasukan",
      type: "income",
      icon: TrendingUp,
    },
    {
      title: "Total Pengeluaran",
      amount: summary.totalExpense,
      description: "Akumulasi seluruh pengeluaran",
      type: "expense",
      icon: TrendingDown,
    },
  ];

  // =====================================================
  // RETRY GET TRANSACTIONS
  // =====================================================

  function handleRetry() {
    setIsLoading(true);
    setErrorMessage("");
    loadTransactions();
  }

  // =====================================================
  // RENDER
  // =====================================================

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
            <button
              type="button"
              className="flex h-10 cursor-pointer items-center gap-2 rounded-xl border border-zinc-200 bg-white px-3 text-sm text-zinc-700 transition hover:bg-zinc-50"
            >
              <CalendarDays size={17} className="text-zinc-500" />
              <span>Semua waktu</span>
              <ChevronDown size={15} className="text-zinc-400" />
            </button>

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
