"use client";

import { useMemo, useState } from "react";
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ArrowUp,
  ArrowDown,
  Download,
  Search,
  MoreHorizontal,
  Receipt,
} from "lucide-react";
import {
  TRANSACTION_LIST_DUMMY_DATA,
  CATEGORY_ICONS,
  TRANSACTION_TABS,
  SORT_OPTIONS,
  PAGE_SIZE,
} from "./data/transaksi-dummy-data";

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

// "2026-11-28" -> "28 Nov 2026"
const formatDate = (iso) => {
  const [year, month, day] = iso.split("-");
  return `${Number(day)} ${MONTH_NAMES[Number(month) - 1]} ${year}`;
};

// 2500000 -> "2.500.000"
const formatRupiah = (value) =>
  String(value).replace(/\B(?=(\d{3})+(?!\d))/g, ".");

// 65000 + expense -> "−Rp65.000"
const formatSignedAmount = (item) =>
  `${item.type === "income" ? "+" : "−"}Rp${formatRupiah(item.amount)}`;

// =====================================================
// SECTION 2: TRANSACTION LIST
// Tab, pencarian, filter, tabel, dan pagination
// =====================================================
export default function TransactionList() {
  // State filter, pengurutan, halaman, dan baris terpilih
  const [activeTab, setActiveTab] = useState("all");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sortBy, setSortBy] = useState("newest");
  const [page, setPage] = useState(1);
  const [selectedIds, setSelectedIds] = useState(new Set());

  // Opsi dropdown diambil dari data
  const categoryOptions = useMemo(
    () => [
      ...new Set(TRANSACTION_LIST_DUMMY_DATA.map((item) => item.category)),
    ],
    [],
  );

  // Jumlah transaksi per tab (tidak terpengaruh filter lain)
  const tabCounts = {
    all: TRANSACTION_LIST_DUMMY_DATA.length,
    income: TRANSACTION_LIST_DUMMY_DATA.filter((item) => item.type === "income")
      .length,
    expense: TRANSACTION_LIST_DUMMY_DATA.filter(
      (item) => item.type === "expense",
    ).length,
  };

  // Filter + urutkan data
  const filteredTransactions = useMemo(() => {
    const keyword = search.trim().toLowerCase();

    const result = TRANSACTION_LIST_DUMMY_DATA.filter((item) => {
      const matchTab = activeTab === "all" || item.type === activeTab;
      const matchCategory = category === "all" || item.category === category;
      const matchSearch =
        keyword === "" ||
        item.title.toLowerCase().includes(keyword) ||
        item.note.toLowerCase().includes(keyword);

      return matchTab && matchCategory && matchSearch;
    });

    return result.sort((a, b) => {
      if (sortBy === "oldest")
        return a.date.localeCompare(b.date) || a.id - b.id;
      if (sortBy === "highest") return b.amount - a.amount;
      if (sortBy === "lowest") return a.amount - b.amount;
      return b.date.localeCompare(a.date) || a.id - b.id;
    });
  }, [activeTab, search, category, sortBy]);

  // Pagination
  const totalItems = filteredTransactions.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const startIndex = (currentPage - 1) * PAGE_SIZE;
  const pageItems = filteredTransactions.slice(
    startIndex,
    startIndex + PAGE_SIZE,
  );

  // Checkbox "pilih semua" untuk baris di halaman aktif
  const isAllSelected =
    pageItems.length > 0 && pageItems.every((item) => selectedIds.has(item.id));

  const toggleSelectAll = () => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      pageItems.forEach((item) =>
        isAllSelected ? next.delete(item.id) : next.add(item.id),
      );
      return next;
    });
  };

  const toggleSelectOne = (id) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  // Ekspor hasil filter ke file CSV
  const handleExportCsv = () => {
    const escapeCell = (value) => `"${String(value).replace(/"/g, '""')}"`;
    const header = [
      "Tanggal",
      "Transaksi",
      "Catatan",
      "Kategori",
      "Jenis",
      "Jumlah",
    ];
    const rows = filteredTransactions.map((item) => [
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
    link.click();
    URL.revokeObjectURL(url);
  };

  // Style bersama untuk dropdown filter
  const selectClass =
    "h-10 w-full cursor-pointer appearance-none rounded-xl border border-zinc-200 bg-white pl-3 pr-9 text-sm text-zinc-700 outline-none transition hover:border-zinc-300 focus:border-emerald-500";

  return (
    <section className="mt-6 overflow-hidden rounded-2xl border border-zinc-200 bg-white">
      {/* Toolbar: Tabs & Export */}
      <div className="flex flex-col gap-3 px-6 pt-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="inline-flex w-fit items-center gap-1 rounded-xl bg-[#f1f5f3] p-1">
          {TRANSACTION_TABS.map((tab) => {
            const isActive = activeTab === tab.key;

            return (
              <button
                key={tab.key}
                onClick={() => {
                  setActiveTab(tab.key);
                  setPage(1);
                }}
                className={`flex cursor-pointer items-center gap-3 rounded-lg px-4 py-2 text-xs font-medium transition ${
                  isActive
                    ? "bg-white text-primary shadow-sm"
                    : "text-zinc-500 hover:text-zinc-700"
                }`}
              >
                {tab.label}

                <span
                  className={`rounded-md bg-[#e6eeea] px-2 py-0.5 text-[10px] ${
                    isActive ? "text-primary" : "text-zinc-500"
                  }`}
                >
                  {tabCounts[tab.key]}
                </span>
              </button>
            );
          })}
        </div>

        <button
          onClick={handleExportCsv}
          className="flex h-10 w-fit cursor-pointer items-center gap-2 rounded-xl border border-zinc-200 bg-white px-4 text-sm text-zinc-700 transition hover:bg-zinc-50"
        >
          <Download size={17} className="text-zinc-600" />
          <span>Ekspor CSV</span>
        </button>
      </div>

      {/* Search & Filters */}
      <div className="flex flex-col gap-3 px-6 pb-5 pt-4 lg:flex-row">
        <div className="relative flex-1">
          <Search
            size={17}
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500"
          />

          <input
            type="text"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            placeholder="Cari nama atau catatan transaksi..."
            className="h-10 w-full rounded-xl border border-zinc-200 bg-white pl-10 pr-3 text-sm text-zinc-700 outline-none transition placeholder:text-zinc-400 hover:border-zinc-300 focus:border-emerald-500"
          />
        </div>

        {/* Filter Kategori */}
        <div className="relative w-full lg:w-46">
          <select
            value={category}
            onChange={(e) => {
              setCategory(e.target.value);
              setPage(1);
            }}
            className={selectClass}
          >
            <option value="all">Semua kategori</option>
            {categoryOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>

          <ChevronDown
            size={16}
            className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500"
          />
        </div>

        {/* Pengurutan */}
        <div className="relative w-full lg:w-48">
          <select
            value={sortBy}
            onChange={(e) => {
              setSortBy(e.target.value);
              setPage(1);
            }}
            className={selectClass}
          >
            {SORT_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>

          <ChevronDown
            size={16}
            className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500"
          />
        </div>
      </div>

      {/* Transaction Table */}
      <div className="overflow-x-auto">
        <div className="min-w-225">
          {/* Table Header */}
          <div className="grid grid-cols-[28px_2.4fr_1.4fr_1.1fr_1.3fr_32px] items-center gap-x-4 bg-[#f6f8f7] px-6 py-3 text-[11px] font-medium text-zinc-500">
            <input
              type="checkbox"
              checked={isAllSelected}
              onChange={toggleSelectAll}
              aria-label="Pilih semua transaksi di halaman ini"
              className="h-4 w-4 cursor-pointer rounded accent-primary"
            />
            <span>Transaksi</span>
            <span>Kategori</span>

            <span className="flex items-center gap-1">
              Tanggal
              {sortBy === "newest" && <ArrowDown size={12} />}
              {sortBy === "oldest" && <ArrowUp size={12} />}
            </span>

            <span className="text-right">Jumlah</span>
            <span />
          </div>

          {/* Table Rows */}
          <div className="px-6">
            {pageItems.length === 0 ? (
              <div className="py-16 text-center">
                <p className="text-sm font-medium text-zinc-700">
                  Tidak ada transaksi yang cocok
                </p>
                <p className="mt-1 text-xs text-zinc-400">
                  Coba ubah kata kunci atau filter yang dipakai.
                </p>
              </div>
            ) : (
              pageItems.map((item) => {
                const Icon = CATEGORY_ICONS[item.category] ?? Receipt;
                const isIncome = item.type === "income";
                const isSelected = selectedIds.has(item.id);

                return (
                  <div
                    key={item.id}
                    className={`grid grid-cols-[28px_2.4fr_1.4fr_1.1fr_1.3fr_32px] items-center gap-x-4 border-b border-zinc-100 py-2 transition ${
                      isSelected ? "bg-emerald-50/40" : ""
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={() => toggleSelectOne(item.id)}
                      aria-label={`Pilih transaksi ${item.title}`}
                      className="h-4 w-4 cursor-pointer rounded accent-primary"
                    />

                    {/* Transaction Information */}
                    <div className="flex min-w-0 items-center gap-3">
                      <div
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                          isIncome
                            ? "bg-emerald-50 text-primary"
                            : "bg-orange-50 text-orange-700"
                        }`}
                      >
                        <Icon size={19} strokeWidth={1.8} />
                      </div>

                      <div className="min-w-0">
                        <p className="truncate text-[13px] font-medium text-zinc-800">
                          {item.title}
                        </p>

                        <p className="mt-0.5 truncate text-[11px] text-zinc-500">
                          {item.note}
                        </p>
                      </div>
                    </div>

                    {/* Transaction Category */}
                    <span
                      className={`w-full max-w-40 truncate rounded-md px-2.5 py-1.5 text-[11px] ${
                        isIncome
                          ? "bg-emerald-50 text-primary"
                          : "bg-[#f1f5f3] text-zinc-600"
                      }`}
                    >
                      {item.category}
                    </span>

                    {/* Transaction Date */}
                    <span className="text-xs text-zinc-500">
                      {formatDate(item.date)}
                    </span>

                    {/* Transaction Amount */}
                    <span
                      className={`text-right text-[13px] font-semibold ${
                        isIncome ? "text-primary" : "text-zinc-800"
                      }`}
                    >
                      {formatSignedAmount(item)}
                    </span>

                    {/* Row Actions */}
                    <button
                      aria-label={`Menu transaksi ${item.title}`}
                      className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-zinc-500 transition hover:bg-zinc-100"
                    >
                      <MoreHorizontal size={17} />
                    </button>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>

      {/* Pagination */}
      <div className="flex flex-col gap-3 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-zinc-500">
          {totalItems === 0
            ? "Menampilkan 0 transaksi"
            : `Menampilkan ${startIndex + 1}–${startIndex + pageItems.length} dari ${totalItems} transaksi`}
        </p>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setPage(Math.max(1, currentPage - 1))}
            disabled={currentPage === 1}
            aria-label="Halaman sebelumnya"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 transition hover:bg-zinc-50 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-white"
          >
            <ChevronLeft size={16} />
          </button>

          {Array.from({ length: totalPages }, (_, index) => index + 1).map(
            (pageNumber) => (
              <button
                key={pageNumber}
                onClick={() => setPage(pageNumber)}
                className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border text-xs font-medium transition ${
                  pageNumber === currentPage
                    ? "border-primary bg-primary text-white"
                    : "border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50"
                }`}
              >
                {pageNumber}
              </button>
            ),
          )}

          <button
            onClick={() => setPage(Math.min(totalPages, currentPage + 1))}
            disabled={currentPage === totalPages}
            className="flex h-9 cursor-pointer items-center gap-3 rounded-lg border border-zinc-200 bg-white px-3 text-xs text-zinc-700 transition hover:bg-zinc-50 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-white"
          >
            Berikutnya
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
}
