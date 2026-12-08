"use client";

import { useState, useEffect, useCallback, useMemo } from "react";

// =====================================================
// HELPER: AMBIL PERIODE TRANSAKSI
// =====================================================

function getTransactionPeriod(date) {
  const transactionDate = new Date(date);

  if (Number.isNaN(transactionDate.getTime())) {
    return null;
  }

  return {
    year: transactionDate.getUTCFullYear(),
    month: transactionDate.getUTCMonth() + 1,
  };
}

// =====================================================
// CUSTOM HOOK: TRANSACTION OVERVIEW
// =====================================================

export default function useTransactionOverview({
  selectedYear,
  selectedMonth,
}) {
  // ===================================================
  // STATE DATA TRANSAKSI
  // ===================================================

  const [transactions, setTransactions] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  // ===================================================
  // GET TRANSACTIONS
  // ===================================================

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

      if (signal?.aborted) return;

      setTransactions(result.data.transactions || []);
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

  // ===================================================
  // LOAD DATA SAAT HALAMAN DIBUKA
  // ===================================================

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

  // ===================================================
  // DETEKSI PERIODE YANG TERSEDIA
  // ===================================================

  const availablePeriods = useMemo(() => {
    const periods = new Map();

    transactions.forEach((transaction) => {
      const period = getTransactionPeriod(transaction.date);

      if (!period) return;

      const { year, month } = period;

      if (!periods.has(year)) {
        periods.set(year, new Set());
      }

      periods.get(year).add(month);
    });

    return Array.from(periods.entries())
      .map(([year, months]) => ({
        year,
        months: Array.from(months).sort((a, b) => b - a),
      }))
      .sort((a, b) => b.year - a.year);
  }, [transactions]);

  // ===================================================
  // FILTER TRANSAKSI BERDASARKAN PERIODE
  // ===================================================

  const filteredTransactions = useMemo(() => {
    return transactions.filter((transaction) => {
      const period = getTransactionPeriod(transaction.date);

      if (!period) return false;

      const matchesYear =
        selectedYear === "ALL" || period.year === Number(selectedYear);

      const matchesMonth =
        selectedMonth === "ALL" || period.month === Number(selectedMonth);

      return matchesYear && matchesMonth;
    });
  }, [transactions, selectedYear, selectedMonth]);

  // ===================================================
  // HITUNG STATISTIK
  // ===================================================

  const summary = useMemo(() => {
    const totalIncome = filteredTransactions.reduce((total, transaction) => {
      return String(transaction.type).toUpperCase() === "INCOME"
        ? total + Number(transaction.amount)
        : total;
    }, 0);

    const totalExpense = filteredTransactions.reduce((total, transaction) => {
      return String(transaction.type).toUpperCase() === "EXPENSE"
        ? total + Number(transaction.amount)
        : total;
    }, 0);

    return {
      totalIncome,
      totalExpense,
      balance: totalIncome - totalExpense,
    };
  }, [filteredTransactions]);

  // ===================================================
  // POST TRANSACTION
  // ===================================================

  const handleSaveTransaction = useCallback(
    async (data) => {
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

      await loadTransactions();

      window.dispatchEvent(new Event("myfin:transactions-updated"));
    },
    [loadTransactions],
  );

  // ===================================================
  // RETRY GET TRANSACTIONS
  // ===================================================

  const handleRetry = useCallback(() => {
    setIsLoading(true);
    setErrorMessage("");
    loadTransactions();
  }, [loadTransactions]);

  // ===================================================
  // RETURN DATA DAN FUNCTION
  // ===================================================

  return {
    transactions,
    availablePeriods,
    filteredTransactions,
    summary,

    isLoading,
    errorMessage,

    loadTransactions,
    handleSaveTransaction,
    handleRetry,
  };
}
