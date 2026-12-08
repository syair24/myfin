"use client";

import { createPortal } from "react-dom";

import {
  MoreHorizontal,
  Pencil,
  Trash2,
  X,
  CalendarDays,
  Utensils,
} from "lucide-react";

import useMenuList from "./data/MenuList";

export default function MenuList({
  item,
  openActionId,
  setOpenActionId,
  onSuccess,
}) {
  // =====================================================
  // AMBIL LOGIC DARI CUSTOM HOOK
  // =====================================================

  const {
    // Dropdown
    isOpen,
    menuButtonRef,
    menuRef,
    menuPosition,
    handleMenuClick,

    // Modal edit
    isEditOpen,
    setIsEditOpen,

    // Form
    type,
    amount,
    setAmount,
    category,
    setCategory,
    date,
    setDate,
    title,
    setTitle,
    note,
    setNote,

    // Format
    formattedAmount,
    isExpense,

    // Status
    isSaving,
    errorMessage,
    isDeleting,

    // Functions
    handleEdit,
    handleTypeChange,
    handleSubmit,
    handleDelete,
  } = useMenuList({
    item,
    openActionId,
    setOpenActionId,
    onSuccess,
  });

  return (
    <>
      {/* =====================================================
          MENU ACTION
      ===================================================== */}

      <div className="flex justify-center">
        <button
          ref={menuButtonRef}
          type="button"
          aria-label={`Menu transaksi ${item.title}`}
          onClick={handleMenuClick}
          className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-zinc-500 transition hover:bg-zinc-100"
        >
          <MoreHorizontal size={17} />
        </button>
      </div>

      {/* =====================================================
          DROPDOWN PORTAL
      ===================================================== */}

      {isOpen &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            ref={menuRef}
            className="fixed z-999999 w-36 overflow-hidden rounded-xl border border-zinc-200 bg-white py-1 shadow-xl"
            style={{
              top: menuPosition.top,
              right: menuPosition.right,
              transform: menuPosition.showAbove ? "translateY(-100%)" : "none",
            }}
          >
            {/* EDIT */}

            <button
              type="button"
              onClick={handleEdit}
              className="flex w-full cursor-pointer items-center gap-2 px-3 py-2 text-left text-sm text-zinc-700 transition hover:bg-zinc-100"
            >
              <Pencil size={15} />
              Edit
            </button>

            {/* DELETE */}

            <button
              type="button"
              onClick={handleDelete}
              disabled={isDeleting}
              className="flex w-full cursor-pointer items-center gap-2 px-3 py-2 text-left text-sm text-red-500 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Trash2 size={15} />
              {isDeleting ? "Menghapus..." : "Hapus"}
            </button>
          </div>,
          document.body,
        )}

      {/* =====================================================
          MODAL EDIT
      ===================================================== */}

      {isEditOpen &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className="fixed inset-0 z-999999 flex items-center justify-center overflow-y-auto overscroll-contain bg-black/50 p-3 backdrop-blur-[3px] sm:p-5"
            style={{
              position: "fixed",
              isolation: "isolate",
            }}
            onMouseDown={(e) => {
              if (e.target === e.currentTarget && !isSaving) {
                setIsEditOpen(false);
              }
            }}
          >
            <div className="relative flex max-h-[calc(100dvh-1.5rem)] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-2xl">
              {/* HEADER */}

              <div className="flex shrink-0 items-start justify-between px-6 pt-6">
                <div>
                  <h2 className="text-xl font-bold tracking-tight text-primary">
                    Edit transaksi
                  </h2>

                  <p className="mt-1 text-xs text-zinc-500">
                    Perbarui informasi transaksi kamu.
                  </p>
                </div>

                <button
                  type="button"
                  disabled={isSaving}
                  onClick={() => setIsEditOpen(false)}
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-zinc-500 transition hover:bg-zinc-100 hover:text-primary disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <X size={18} />
                </button>
              </div>

              {/* FORM */}

              <form
                onSubmit={handleSubmit}
                className="flex min-h-0 flex-1 flex-col"
              >
                <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
                  <div className="px-6 py-5">
                    {/* JENIS TRANSAKSI */}

                    <div className="grid grid-cols-2 rounded-xl bg-zinc-100 p-1">
                      <button
                        type="button"
                        disabled={isSaving}
                        onClick={() => handleTypeChange("EXPENSE")}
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
                        disabled={isSaving}
                        onClick={() => handleTypeChange("INCOME")}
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
                          step="0.01"
                          required
                          disabled={isSaving}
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

                          <input
                            type="text"
                            required
                            maxLength={100}
                            disabled={isSaving}
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                            placeholder="Kategori transaksi"
                            className="h-10 w-full rounded-lg border border-zinc-200 bg-white pl-9 pr-3 text-xs text-zinc-700 outline-none transition focus:border-primary"
                          />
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
                            disabled={isSaving}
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
                        disabled={isSaving}
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="Contoh: Makan siang"
                        className="h-10 w-full rounded-lg border border-zinc-200 bg-white px-3 text-xs text-zinc-700 outline-none transition placeholder:text-zinc-400 focus:border-primary"
                      />
                    </div>

                    {/* CATATAN */}

                    <div className="mt-5">
                      <label className="mb-2 block text-[11px] font-medium text-primary">
                        Catatan{" "}
                        <span className="text-zinc-400">(opsional)</span>
                      </label>

                      <textarea
                        rows={3}
                        maxLength={500}
                        disabled={isSaving}
                        value={note}
                        onChange={(e) => setNote(e.target.value)}
                        placeholder="Tambahkan catatan transaksi..."
                        className="w-full resize-none rounded-lg border border-zinc-200 bg-white px-3 py-3 text-xs text-zinc-700 outline-none transition placeholder:text-zinc-400 focus:border-primary"
                      />
                    </div>

                    {/* PESAN ERROR */}

                    {errorMessage && (
                      <div className="mt-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2">
                        <p className="text-xs text-red-500">{errorMessage}</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* FOOTER */}

                <div className="flex shrink-0 items-center justify-end gap-3 border-t border-zinc-100 bg-white px-6 py-4">
                  <button
                    type="button"
                    disabled={isSaving}
                    onClick={() => setIsEditOpen(false)}
                    className="h-10 cursor-pointer rounded-lg border border-zinc-200 bg-white px-5 text-xs font-medium text-zinc-600 transition hover:bg-zinc-50 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    Batal
                  </button>

                  <button
                    type="submit"
                    disabled={
                      isSaving ||
                      !amount ||
                      Number(amount) <= 0 ||
                      !title.trim() ||
                      !category.trim() ||
                      !date
                    }
                    className={`h-10 cursor-pointer rounded-lg px-5 text-xs font-semibold text-white transition disabled:cursor-not-allowed disabled:opacity-50 ${
                      isExpense
                        ? "bg-red-500 hover:bg-red-600"
                        : "bg-primary hover:bg-primary-hover"
                    }`}
                  >
                    {isSaving ? "Menyimpan..." : "Simpan perubahan"}
                  </button>
                </div>
              </form>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
