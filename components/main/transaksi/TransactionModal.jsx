"use client";

import { createPortal } from "react-dom";
import { X, CalendarDays, Utensils } from "lucide-react";

import { useTransactionModal } from "./data/TransactionModal.js";

export default function TransactionModal({ onClose, onSave, onSuccess }) {
  const {
    mounted,
    modalScrollRef,
    modalContentRef,
    type,
    handleTypeChange,
    amount,
    setAmount,
    formattedAmount,
    category,
    setCategory,
    categories,
    date,
    setDate,
    title,
    setTitle,
    note,
    setNote,
    saving,
    errorMessage,
    handleSubmit,
  } = useTransactionModal({
    onClose,
    onSave,
    onSuccess,
  });

  const isExpense = type === "expense";

  if (!mounted) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-9999 flex items-center justify-center overflow-hidden overscroll-contain bg-black/50 p-3 backdrop-blur-[3px] sm:p-5"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget && !saving) {
          onClose?.();
        }
      }}
    >
      <div className="relative flex max-h-[calc(100dvh-1.5rem)] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-2xl">
        {/* MODAL HEADER */}
        <div className="flex shrink-0 items-start justify-between px-6 pt-6">
          <div>
            <h2 className="text-xl font-bold tracking-tight text-primary">
              Tambah transaksi
            </h2>

            <p className="mt-1 text-xs text-zinc-500">
              Catat hari ini, lebih terencana esok hari.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={saving}
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-zinc-500 transition hover:bg-zinc-100 hover:text-primary disabled:cursor-not-allowed disabled:opacity-50"
          >
            <X size={18} />
          </button>
        </div>

        {/* MODAL FORM */}
        <form onSubmit={handleSubmit} className="flex min-h-0 flex-1 flex-col">
          <div
            ref={modalScrollRef}
            className="min-h-0 flex-1 overflow-y-auto overscroll-contain"
          >
            <div ref={modalContentRef} className="px-6 py-5">
              {/* JENIS TRANSAKSI */}
              <div className="grid grid-cols-2 rounded-xl bg-zinc-100 p-1">
                <button
                  type="button"
                  onClick={() => handleTypeChange("expense")}
                  disabled={saving}
                  className={`h-9 cursor-pointer rounded-lg text-xs font-semibold transition ${
                    isExpense
                      ? "bg-white text-red-500 shadow-sm"
                      : "text-zinc-500 hover:text-red-500"
                  }`}
                >
                  Pengeluaran
                </button>

                <button
                  type="button"
                  onClick={() => handleTypeChange("income")}
                  disabled={saving}
                  className={`h-9 cursor-pointer rounded-lg text-xs font-semibold transition ${
                    !isExpense
                      ? "bg-white text-primary shadow-sm"
                      : "text-zinc-500 hover:text-primary"
                  }`}
                >
                  Pemasukan
                </button>
              </div>

              {/* NOMINAL */}
              <div
                className={`mt-5 rounded-xl p-4 ${
                  isExpense ? "bg-red-50" : "bg-[#edf5f1]"
                }`}
              >
                <label className="text-[11px] font-medium text-zinc-500">
                  Nominal {isExpense ? "pengeluaran" : "pemasukan"}
                </label>

                <div className="mt-1 flex items-center gap-2">
                  <span
                    className={`text-sm font-semibold ${
                      isExpense ? "text-red-500" : "text-primary"
                    }`}
                  >
                    Rp
                  </span>

                  <input
                    type="number"
                    min="1"
                    step="1"
                    required
                    disabled={saving}
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="0"
                    className={`w-full min-w-0 bg-transparent text-2xl font-bold tracking-tight outline-none placeholder:text-zinc-300 ${
                      isExpense ? "text-red-500" : "text-primary"
                    }`}
                  />
                </div>

                <p className="mt-1 text-[10px] text-zinc-400">
                  {amount
                    ? `Rp ${formattedAmount}`
                    : "Masukkan nominal transaksi"}
                </p>
              </div>

              {/* KATEGORI DAN TANGGAL */}
              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-[11px] font-medium text-primary">
                    Kategori
                  </label>

                  <div className="relative">
                    <Utensils
                      size={15}
                      className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400"
                    />

                    <select
                      value={category}
                      disabled={saving}
                      onChange={(e) => setCategory(e.target.value)}
                      className="h-10 w-full cursor-pointer appearance-none rounded-lg border border-zinc-200 bg-white pl-9 pr-8 text-xs text-zinc-700 outline-none transition focus:border-primary"
                    >
                      {categories.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>

                    <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500">
                      ▾
                    </span>
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-[11px] font-medium text-primary">
                    Tanggal
                  </label>

                  <div className="relative">
                    <CalendarDays
                      size={15}
                      className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400"
                    />

                    <input
                      type="date"
                      required
                      disabled={saving}
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="h-10 w-full rounded-lg border border-zinc-200 bg-white pl-9 pr-2 text-xs text-zinc-700 outline-none transition focus:border-primary"
                    />
                  </div>
                </div>
              </div>

              {/* NAMA TRANSAKSI */}
              <div className="mt-5">
                <label className="mb-2 block text-[11px] font-medium text-primary">
                  Nama transaksi
                </label>

                <input
                  type="text"
                  required
                  maxLength={100}
                  disabled={saving}
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Contoh: Makan siang"
                  className="h-10 w-full rounded-lg border border-zinc-200 bg-white px-3 text-xs text-zinc-700 outline-none transition placeholder:text-zinc-400 focus:border-primary"
                />
              </div>

              {/* CATATAN */}
              <div className="mt-5">
                <label className="mb-2 block text-[11px] font-medium text-primary">
                  Catatan <span className="text-zinc-400">(opsional)</span>
                </label>

                <textarea
                  rows={3}
                  maxLength={500}
                  disabled={saving}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Tambahkan catatan transaksi..."
                  className="w-full resize-none rounded-lg border border-zinc-200 bg-white px-3 py-3 text-xs text-zinc-700 outline-none transition placeholder:text-zinc-400 focus:border-primary"
                />
              </div>

              {/* PESAN ERROR */}
              {errorMessage && (
                <p className="mt-3 text-xs text-red-500" role="alert">
                  {errorMessage}
                </p>
              )}
            </div>
          </div>

          {/* MODAL FOOTER */}
          <div className="flex shrink-0 items-center justify-end gap-3 border-t border-zinc-100 bg-white px-6 py-4">
            <button
              type="button"
              onClick={onClose}
              disabled={saving}
              className="h-10 cursor-pointer rounded-lg border border-zinc-200 bg-white px-5 text-xs font-medium text-zinc-600 transition hover:bg-zinc-50 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Batal
            </button>

            <button
              type="submit"
              disabled={
                saving || !amount || Number(amount) <= 0 || !title.trim()
              }
              className={`h-10 cursor-pointer rounded-lg px-5 text-xs font-semibold text-white transition disabled:cursor-not-allowed disabled:opacity-50 ${
                isExpense
                  ? "bg-red-500 hover:bg-red-600"
                  : "bg-primary hover:bg-primary-hover"
              }`}
            >
              {saving ? "Menyimpan..." : "Simpan transaksi"}
            </button>
          </div>
        </form>
      </div>
    </div>,
    document.body,
  );
}
