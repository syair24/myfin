"use client";

import { useEffect, useRef, useState } from "react";

import { CalendarDays, ChevronDown, Check, RotateCcw } from "lucide-react";

// =====================================================
// NAMA BULAN
// =====================================================

const MONTH_NAMES = [
  "Januari",
  "Februari",
  "Maret",
  "April",
  "Mei",
  "Juni",
  "Juli",
  "Agustus",
  "September",
  "Oktober",
  "November",
  "Desember",
];

// =====================================================
// PERIOD PICKER
// =====================================================

export default function PeriodPicker({
  selectedYear = "ALL",
  selectedMonth = "ALL",
  availablePeriods = [],
  onYearChange,
  onMonthChange,
}) {
  const [isOpen, setIsOpen] = useState(false);

  const pickerRef = useRef(null);

  // ===================================================
  // LABEL PERIODE
  // ===================================================

  const filterLabel =
    selectedYear === "ALL"
      ? "Semua waktu"
      : selectedMonth === "ALL"
        ? `Tahun ${selectedYear}`
        : `${MONTH_NAMES[Number(selectedMonth) - 1]} ${selectedYear}`;

  // ===================================================
  // DAFTAR BULAN BERDASARKAN TAHUN
  // ===================================================

  const selectedPeriod = availablePeriods.find(
    (period) => Number(period.year) === Number(selectedYear),
  );

  const availableMonths = selectedPeriod?.months || [];

  // ===================================================
  // TUTUP DROPDOWN KETIKA KLIK DI LUAR
  // ===================================================

  useEffect(() => {
    function handleClickOutside(event) {
      if (pickerRef.current && !pickerRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }

    function handleEscape(event) {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  // ===================================================
  // HANDLER TAHUN
  // ===================================================

  function handleYearChange(event) {
    const year = event.target.value;

    onYearChange?.(year);

    // Reset bulan ketika tahun berubah
    onMonthChange?.("ALL");
  }

  // ===================================================
  // HANDLER BULAN
  // ===================================================

  function handleMonthChange(event) {
    onMonthChange?.(event.target.value);
    setIsOpen(false);
  }

  // ===================================================
  // RESET FILTER
  // ===================================================

  function handleReset() {
    onYearChange?.("ALL");
    onMonthChange?.("ALL");
    setIsOpen(false);
  }

  // ===================================================
  // SELECT STYLE
  // ===================================================

  const selectClass =
    "h-10 w-full cursor-pointer appearance-none rounded-xl border border-zinc-200 bg-white px-3 pr-9 text-sm text-zinc-700 outline-none transition hover:border-zinc-300 focus:border-emerald-500";

  // ===================================================
  // RENDER
  // ===================================================

  return (
    <div ref={pickerRef} className="relative">
      {/* TRIGGER BUTTON */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        className="flex h-10 cursor-pointer items-center gap-2 rounded-xl border border-zinc-200 bg-white px-4 text-sm text-zinc-700 transition hover:border-zinc-300 hover:bg-zinc-50"
      >
        <CalendarDays size={16} className="text-zinc-500" />

        <span className="font-medium">{filterLabel}</span>

        <ChevronDown
          size={15}
          className={`text-zinc-500 transition-transform ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {/* DROPDOWN */}
      {isOpen && (
        <div className="absolute right-0 z-50 mt-2 w-72 rounded-2xl border border-zinc-200 bg-white p-4 shadow-xl">
          {/* HEADER */}
          <div className="mb-4">
            <p className="text-sm font-semibold text-zinc-800">
              Filter Periode
            </p>

            <p className="mt-1 text-xs text-zinc-500">
              Pilih tahun dan bulan transaksi.
            </p>
          </div>

          {/* YEAR */}
          <div className="mb-3">
            <label className="mb-1.5 block text-xs font-medium text-zinc-600">
              Tahun
            </label>

            <div className="relative">
              <select
                value={selectedYear}
                onChange={handleYearChange}
                className={selectClass}
              >
                <option value="ALL">Semua tahun</option>

                {availablePeriods.map((period) => (
                  <option key={period.year} value={period.year}>
                    {period.year}
                  </option>
                ))}
              </select>

              <ChevronDown
                size={15}
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500"
              />
            </div>
          </div>

          {/* MONTH */}
          <div className="mb-4">
            <label className="mb-1.5 block text-xs font-medium text-zinc-600">
              Bulan
            </label>

            <div className="relative">
              <select
                value={selectedMonth}
                onChange={handleMonthChange}
                disabled={selectedYear === "ALL"}
                className={`${selectClass} disabled:cursor-not-allowed disabled:bg-zinc-50 disabled:text-zinc-400`}
              >
                <option value="ALL">Semua bulan</option>

                {availableMonths.map((month) => (
                  <option key={month} value={month}>
                    {MONTH_NAMES[Number(month) - 1]}
                  </option>
                ))}
              </select>

              <ChevronDown
                size={15}
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500"
              />
            </div>
          </div>

          {/* INFO */}
          <div className="mb-4 flex items-start gap-2 rounded-xl bg-[#f1f5f3] p-3">
            <Check size={15} className="mt-0.5 shrink-0 text-primary" />

            <p className="text-[11px] leading-relaxed text-zinc-600">
              Hanya tahun dan bulan yang memiliki transaksi yang ditampilkan.
            </p>
          </div>

          {/* RESET */}
          <button
            type="button"
            onClick={handleReset}
            className="flex h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-zinc-200 bg-white text-xs font-medium text-zinc-600 transition hover:bg-zinc-50"
          >
            <RotateCcw size={14} />
            Reset filter
          </button>
        </div>
      )}
    </div>
  );
}
