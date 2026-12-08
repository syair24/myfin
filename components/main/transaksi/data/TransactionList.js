"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

// =====================================================
// CONSTANTS
// =====================================================

const PAGE_SIZE = 10;

const MONTH_NAMES = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "Mei",
  "Jun",
  "Jul",
  "Agu",
  "Sep",
  "Okt",
  "Nov",
  "Des",
];

export const TRANSACTION_TABS = [
  { key: "all", label: "Semua" },
  { key: "income", label: "Pemasukan" },
  { key: "expense", label: "Pengeluaran" },
];

export const SORT_OPTIONS = [
  { value: "newest", label: "Terbaru" },
  { value: "oldest", label: "Terlama" },
  { value: "highest", label: "Jumlah tertinggi" },
  { value: "lowest", label: "Jumlah terendah" },
];

// =====================================================
// HELPER: FORMAT TANGGAL
// =====================================================

export const formatDate = (value) => {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "-";

  const day = date.getDate();
  const month = MONTH_NAMES[date.getMonth()];
  const year = date.getFullYear();

  return `${day} ${month} ${year}`;
};

// =====================================================
// HELPER: FORMAT RUPIAH
// =====================================================

const formatRupiah = (value) =>
  String(Number(value) || 0).replace(/\B(?=(\d{3})+(?!\d))/g, ".");

// =====================================================
// HELPER: FORMAT JUMLAH TRANSAKSI
// =====================================================

export const formatSignedAmount = (item) =>
  `${item.type === "income" ? "+" : "−"}Rp${formatRupiah(item.amount)}`;

// =====================================================
// HOOK: TRANSACTION LIST
// =====================================================

export default function useTransactionList() {
  // =====================================================
  // STATE DATA DARI API
  // =====================================================

  const [transactions, setTransactions] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  // =====================================================
  // STATE FILTER DAN TABEL
  // =====================================================

  const [activeTab, setActiveTab] = useState("all");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sortBy, setSortBy] = useState("newest");
  const [page, setPage] = useState(1);
  const [selectedIds, setSelectedIds] = useState(new Set());

  // =====================================================
  // GET TRANSACTIONS
  // =====================================================

  const fetchTransactions = useCallback(async ({ silent = false } = {}) => {
    try {
      if (!silent) {
        setIsLoading(true);
      }

      setErrorMessage("");

      const response = await fetch("/api/transaksi", {
        method: "GET",
        cache: "no-store",
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Gagal mengambil data transaksi.");
      }

      const formattedTransactions = result.data.transactions.map((item) => ({
        ...item,
        type: item.type === "INCOME" ? "income" : "expense",
        amount: Number(item.amount),
        note: item.note || "",
      }));

      setTransactions(formattedTransactions);

      // Hapus pilihan checkbox yang sudah tidak ada
      setSelectedIds((previous) => {
        const existingIds = new Set(
          formattedTransactions.map((item) => item.id),
        );

        return new Set([...previous].filter((id) => existingIds.has(id)));
      });
    } catch (error) {
      console.error("GET transaksi error:", error);

      setErrorMessage(
        error.message || "Terjadi kesalahan saat mengambil transaksi.",
      );
    } finally {
      if (!silent) {
        setIsLoading(false);
      }
    }
  }, []);

  // =====================================================
  // REFRESH TRANSACTIONS
  // Bisa dipanggil setelah POST, PUT, DELETE
  // =====================================================

  const refreshTransactions = useCallback(() => {
    return fetchTransactions({ silent: true });
  }, [fetchTransactions]);

  // =====================================================
  // AUTO REFRESH TRANSACTIONS
  // Mendengarkan event dari komponen lain
  // =====================================================

  useEffect(() => {
    const handleTransactionsUpdated = () => {
      refreshTransactions();
    };

    window.addEventListener(
      "myfin:transactions-updated",
      handleTransactionsUpdated,
    );

    return () => {
      window.removeEventListener(
        "myfin:transactions-updated",
        handleTransactionsUpdated,
      );
    };
  }, [refreshTransactions]);

  // =====================================================
  // FETCH PERTAMA KALI
  // =====================================================

  useEffect(() => {
    const controller = new AbortController();

    const loadTransactions = async () => {
      try {
        await fetchTransactions({
          silent: false,
          signal: controller.signal,
        });
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Gagal memuat transaksi:", error);
        }
      }
    };

    loadTransactions();

    return () => {
      controller.abort();
    };
  }, [fetchTransactions]);

  // =====================================================
  // CATEGORY OPTIONS
  // =====================================================

  const categoryOptions = useMemo(() => {
    return [...new Set(transactions.map((item) => item.category))].sort();
  }, [transactions]);

  // =====================================================
  // TRANSACTION TAB COUNTS
  // =====================================================

  const tabCounts = {
    all: transactions.length,
    income: transactions.filter((item) => item.type === "income").length,
    expense: transactions.filter((item) => item.type === "expense").length,
  };

  // =====================================================
  // FILTER DAN SORTING
  // =====================================================

  const filteredTransactions = useMemo(() => {
    const keyword = search.trim().toLowerCase();

    const result = transactions.filter((item) => {
      const matchTab = activeTab === "all" || item.type === activeTab;

      const matchCategory = category === "all" || item.category === category;

      const matchSearch =
        keyword === "" ||
        item.title.toLowerCase().includes(keyword) ||
        item.note.toLowerCase().includes(keyword);

      return matchTab && matchCategory && matchSearch;
    });

    return result.sort((a, b) => {
      const dateA = new Date(a.date).getTime();
      const dateB = new Date(b.date).getTime();

      if (sortBy === "oldest") return dateA - dateB;
      if (sortBy === "highest") return b.amount - a.amount;
      if (sortBy === "lowest") return a.amount - b.amount;

      return dateB - dateA;
    });
  }, [transactions, activeTab, search, category, sortBy]);

  // =====================================================
  // PAGINATION
  // =====================================================

  const totalItems = filteredTransactions.length;

  const totalPages = Math.max(1, Math.ceil(totalItems / PAGE_SIZE));

  const currentPage = Math.min(page, totalPages);

  const startIndex = (currentPage - 1) * PAGE_SIZE;

  const pageItems = filteredTransactions.slice(
    startIndex,
    startIndex + PAGE_SIZE,
  );

  // =====================================================
  // CHECKBOX: PILIH SEMUA
  // =====================================================

  const isAllSelected =
    pageItems.length > 0 && pageItems.every((item) => selectedIds.has(item.id));

  const toggleSelectAll = () => {
    setSelectedIds((prev) => {
      const next = new Set(prev);

      const shouldSelectAll = !pageItems.every((item) => next.has(item.id));

      pageItems.forEach((item) => {
        if (shouldSelectAll) {
          next.add(item.id);
        } else {
          next.delete(item.id);
        }
      });

      return next;
    });
  };

  // =====================================================
  // CHECKBOX: PILIH SATU
  // =====================================================

  const toggleSelectOne = (id) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);

      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }

      return next;
    });
  };

  // =====================================================
  // EXPORT CSV
  // =====================================================

  const handleExportCsv = () => {
    const transactionsToExport =
      selectedIds.size > 0
        ? filteredTransactions.filter((item) => selectedIds.has(item.id))
        : filteredTransactions;

    if (transactionsToExport.length === 0) return;

    const escapeCell = (value) =>
      `"${String(value ?? "").replace(/"/g, '""')}"`;

    const header = [
      "Tanggal",
      "Transaksi",
      "Catatan",
      "Kategori",
      "Jenis",
      "Jumlah",
    ];

    const rows = transactionsToExport.map((item) => [
      formatDate(item.date),
      item.title,
      item.note,
      item.category,
      item.type === "income" ? "Pemasukan" : "Pengeluaran",
      item.type === "income" ? item.amount : -item.amount,
    ]);

    const csv = [header, ...rows]
      .map((row) => row.map(escapeCell).join(","))
      .join("\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "transaksi.csv";

    document.body.appendChild(link);
    link.click();
    link.remove();

    URL.revokeObjectURL(url);
  };

  // =====================================================
  // RETURN DATA DAN HANDLERS KE UI
  // =====================================================

  return {
    transactions,
    isLoading,
    errorMessage,

    // Refresh data
    refreshTransactions,

    // Filter
    activeTab,
    setActiveTab,

    search,
    setSearch,

    category,
    setCategory,

    sortBy,
    setSortBy,

    // Pagination
    page,
    setPage,

    // Checkbox
    selectedIds,

    // Data hasil pengolahan
    categoryOptions,
    tabCounts,
    filteredTransactions,

    totalItems,
    totalPages,
    currentPage,
    startIndex,
    pageItems,

    isAllSelected,
    toggleSelectAll,
    toggleSelectOne,

    // Export
    handleExportCsv,
  };
}
