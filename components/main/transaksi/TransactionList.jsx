"use client";

import { useState, useEffect } from "react";
import MenuList from "./MenuList";

import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ArrowUp,
  ArrowDown,
  Download,
  Search,
  Receipt,
} from "lucide-react";

import useTransactionList, {
  TRANSACTION_TABS,
  SORT_OPTIONS,
  formatDate,
  formatSignedAmount,
} from "./data/TransactionList";

export default function TransactionList({ selectedYear, selectedMonth }) {
  const {
    isLoading,
    errorMessage,
    activeTab,
    setActiveTab,
    search,
    setSearch,
    category,
    setCategory,
    sortBy,
    setSortBy,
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
    refreshTransactions,
  } = useTransactionList({
    selectedYear,
    selectedMonth,
  });

  const [openActionId, setOpenActionId] = useState(null);

  // =====================================================
  // RESET PAGE KETIKA FILTER BERUBAH
  // =====================================================

  useEffect(() => {
    setPage(1);
  }, [selectedYear, selectedMonth, setPage]);

  // =====================================================
  // SELECT STYLE
  // =====================================================

  const selectClass =
    "h-10 w-full cursor-pointer appearance-none rounded-xl border border-zinc-200 bg-white pl-3 pr-9 text-sm text-zinc-700 outline-none transition hover:border-zinc-300 focus:border-emerald-500";

  // =====================================================
  // RENDER
  // =====================================================

  return (
    <section className="mt-6 overflow-hidden rounded-2xl border border-zinc-200 bg-white">
      {/* TOOLBAR */}

      <div className="flex flex-col gap-3 px-6 pt-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="inline-flex w-fit items-center gap-1 rounded-xl bg-[#f1f5f3] p-1">
          {TRANSACTION_TABS.map((tab) => {
            const isActive = activeTab === tab.key;

            return (
              <button
                key={tab.key}
                type="button"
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
          type="button"
          onClick={handleExportCsv}
          disabled={filteredTransactions.length === 0}
          className="flex h-10 w-fit cursor-pointer items-center gap-2 rounded-xl border border-zinc-200 bg-white px-4 text-sm text-zinc-700 transition hover:bg-zinc-50 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Download size={17} className="text-zinc-600" />
          <span>Ekspor CSV</span>
        </button>
      </div>

      {/* SEARCH & FILTERS */}

      <div className="flex flex-col gap-3 px-6 pb-5 pt-4 lg:flex-row">
        {/* SEARCH */}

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

        {/* FILTER KATEGORI */}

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

        {/* PENGURUTAN */}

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

      {/* TRANSACTION TABLE */}

      <div className="overflow-x-auto">
        <div className="min-w-225">
          {/* TABLE HEADER */}

          <div className="grid grid-cols-[28px_2.4fr_1.4fr_1.1fr_1.3fr_32px] items-center gap-x-4 bg-[#f6f8f7] px-6 py-3 text-[11px] font-medium text-zinc-500">
            <input
              type="checkbox"
              checked={isAllSelected}
              onChange={(e) => {
                e.stopPropagation();
                toggleSelectAll();
              }}
              onClick={(e) => e.stopPropagation()}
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

          {/* TABLE ROWS */}

          <div className="px-6">
            {isLoading ? (
              <div className="py-16 text-center text-sm text-zinc-500">
                Memuat transaksi...
              </div>
            ) : errorMessage ? (
              <div className="py-16 text-center">
                <p className="text-sm text-red-500">{errorMessage}</p>

                <button
                  type="button"
                  onClick={refreshTransactions}
                  className="mt-3 text-sm font-medium text-primary hover:underline"
                >
                  Coba lagi
                </button>
              </div>
            ) : pageItems.length === 0 ? (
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
                const Icon = Receipt;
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
                      onChange={(e) => {
                        e.stopPropagation();
                        toggleSelectOne(item.id);
                      }}
                      onClick={(e) => e.stopPropagation()}
                      aria-label={`Pilih transaksi ${item.title}`}
                      className="h-4 w-4 cursor-pointer rounded accent-primary"
                    />

                    {/* TRANSACTION INFORMATION */}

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
                          {item.note || "-"}
                        </p>
                      </div>
                    </div>

                    {/* TRANSACTION CATEGORY */}

                    <span
                      className={`w-full max-w-40 truncate rounded-md px-2.5 py-1.5 text-[11px] ${
                        isIncome
                          ? "bg-emerald-50 text-primary"
                          : "bg-[#f1f5f3] text-zinc-600"
                      }`}
                    >
                      {item.category}
                    </span>

                    {/* TRANSACTION DATE */}

                    <span className="text-xs text-zinc-500">
                      {formatDate(item.date)}
                    </span>

                    {/* TRANSACTION AMOUNT */}

                    <span
                      className={`text-right text-[13px] font-semibold ${
                        isIncome ? "text-primary" : "text-zinc-800"
                      }`}
                    >
                      {formatSignedAmount(item)}
                    </span>

                    {/* ROW ACTIONS */}

                    <MenuList
                      item={item}
                      openActionId={openActionId}
                      setOpenActionId={setOpenActionId}
                      onSuccess={refreshTransactions}
                    />
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>

      {/* PAGINATION */}

      <div className="flex flex-col gap-3 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-zinc-500">
          {totalItems === 0
            ? "Menampilkan 0 transaksi"
            : `Menampilkan ${startIndex + 1}–${startIndex + pageItems.length} dari ${totalItems} transaksi`}
        </p>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setPage(Math.max(1, currentPage - 1))}
            disabled={currentPage === 1 || totalItems === 0}
            aria-label="Halaman sebelumnya"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 transition hover:bg-zinc-50 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-white"
          >
            <ChevronLeft size={16} />
          </button>

          {Array.from({ length: totalPages }, (_, index) => index + 1).map(
            (pageNumber) => (
              <button
                key={pageNumber}
                type="button"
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
            type="button"
            onClick={() => setPage(Math.min(totalPages, currentPage + 1))}
            disabled={currentPage === totalPages || totalItems === 0}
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
