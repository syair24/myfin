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

  const day = date.getUTCDate();
  const month = MONTH_NAMES[date.getUTCMonth()];
  const year = date.getUTCFullYear();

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
// HELPER: NORMALISASI JENIS TRANSAKSI
// =====================================================

const normalizeType = (value) => {
  return String(value).toUpperCase() === "INCOME" ? "income" : "expense";
};

// =====================================================
// HELPER: AMBIL PERIODE TRANSAKSI
// Menggunakan tanggal transaksi, bukan createdAt
// =====================================================

const getTransactionPeriod = (value) => {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return null;
  }

  return {
    year: date.getUTCFullYear(),
    month: date.getUTCMonth() + 1,
  };
};

// =====================================================
// HOOK: TRANSACTION LIST
// =====================================================

export default function useTransactionList({
  selectedYear = "ALL",
  selectedMonth = "ALL",
} = {}) {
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

  const fetchTransactions = useCallback(
    async ({ silent = false, signal } = {}) => {
      try {
        if (!silent) {
          setIsLoading(true);
        }

        setErrorMessage("");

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

        const formattedTransactions = (result.data.transactions || []).map(
          (item) => ({
            ...item,
            type: normalizeType(item.type),
            amount: Number(item.amount),
            note: item.note || "",
          }),
        );

        setTransactions(formattedTransactions);

        // Hapus pilihan checkbox yang sudah tidak ada
        setSelectedIds((previous) => {
          const existingIds = new Set(
            formattedTransactions.map((item) => item.id),
          );

          return new Set([...previous].filter((id) => existingIds.has(id)));
        });
      } catch (error) {
        if (error.name === "AbortError") {
          throw error;
        }

        console.error("GET transaksi error:", error);

        setErrorMessage(
          error.message || "Terjadi kesalahan saat mengambil transaksi.",
        );
      } finally {
        if (!signal?.aborted && !silent) {
          setIsLoading(false);
        }
      }
    },
    [],
  );

  // =====================================================
  // REFRESH TRANSACTIONS
  // =====================================================

  const refreshTransactions = useCallback(() => {
    return fetchTransactions({ silent: true });
  }, [fetchTransactions]);

  // =====================================================
  // AUTO REFRESH TRANSACTIONS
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
  // FILTER PERIODE
  // Tahun dan bulan dari PeriodPicker
  // =====================================================

  const periodTransactions = useMemo(() => {
    return transactions.filter((item) => {
      const period = getTransactionPeriod(item.date);

      if (!period) return false;

      const matchYear =
        selectedYear === "ALL" || period.year === Number(selectedYear);

      const matchMonth =
        selectedMonth === "ALL" || period.month === Number(selectedMonth);

      return matchYear && matchMonth;
    });
  }, [transactions, selectedYear, selectedMonth]);

  // =====================================================
  // CATEGORY OPTIONS
  // Mengikuti periode yang dipilih
  // =====================================================

  const categoryOptions = useMemo(() => {
    return [
      ...new Set(
        periodTransactions.map((item) => item.category).filter(Boolean),
      ),
    ].sort();
  }, [periodTransactions]);

  // =====================================================
  // KATEGORI AKTIF
  // Kembali ke semua kategori jika kategori yang
  // dipilih tidak tersedia pada periode tersebut
  // =====================================================

  const effectiveCategory = categoryOptions.includes(category)
    ? category
    : "all";

  // =====================================================
  // TRANSACTION TAB COUNTS
  // Mengikuti periode yang dipilih
  // =====================================================

  const tabCounts = useMemo(
    () => ({
      all: periodTransactions.length,

      income: periodTransactions.filter((item) => item.type === "income")
        .length,

      expense: periodTransactions.filter((item) => item.type === "expense")
        .length,
    }),
    [periodTransactions],
  );

  // =====================================================
  // FILTER DAN SORTING
  // =====================================================

  const filteredTransactions = useMemo(() => {
    const keyword = search.trim().toLowerCase();

    const result = periodTransactions.filter((item) => {
      const matchTab = activeTab === "all" || item.type === activeTab;

      const matchCategory =
        effectiveCategory === "all" || item.category === effectiveCategory;

      const matchSearch =
        keyword === "" ||
        (item.title || "").toLowerCase().includes(keyword) ||
        (item.note || "").toLowerCase().includes(keyword);

      return matchTab && matchCategory && matchSearch;
    });

    return [...result].sort((a, b) => {
      const dateA = new Date(a.date).getTime();
      const dateB = new Date(b.date).getTime();

      if (sortBy === "oldest") return dateA - dateB;
      if (sortBy === "highest") return b.amount - a.amount;
      if (sortBy === "lowest") return a.amount - b.amount;

      return dateB - dateA;
    });
  }, [periodTransactions, activeTab, search, effectiveCategory, sortBy]);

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
  // Mengikuti periode dan filter tabel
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
    periodTransactions,

    isLoading,
    errorMessage,

    refreshTransactions,

    activeTab,
    setActiveTab,

    search,
    setSearch,

    category: effectiveCategory,
    setCategory,

    sortBy,
    setSortBy,

    page,
    setPage,

    selectedIds,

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

    handleExportCsv,
  };
}
