"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import {
  CASHFLOW_CHART_DUMMY_DATA,
  BUDGET_CATEGORIES_DUMMY_DATA,
} from "./data/ringkasan-dummy-data";

// Format angka (juta rupiah) ke teks, contoh: 12.5 -> "Rp12,5 jt"
const formatJt = (value) =>
  `Rp${new Intl.NumberFormat("id-ID", { maximumFractionDigits: 1 }).format(value)} jt`;

// =====================================================
// SECTION 2: CASHFLOW & BUDGET
// Grafik arus kas dan anggaran bulanan
// =====================================================
export default function CashflowBudgetSection() {
  // State untuk filter periode grafik arus kas
  const [period, setPeriod] = useState("6 bulan");

  // State untuk bulan yang sedang di-hover / difokus pada grafik
  const [hoveredMonth, setHoveredMonth] = useState(null);

  // Batas maksimal grafik dalam juta rupiah
  const maxValue = 15;

  // Data grafik mengikuti periode yang dipilih
  const filteredCashflow = CASHFLOW_CHART_DUMMY_DATA.slice(
    period === "3 bulan" ? -3 : period === "5 bulan" ? -5 : 0,
  );

  return (
    <section className="mt-6 grid grid-cols-1 gap-5 xl:grid-cols-[2fr_1fr]">
      {/* SUBSECTION 2A: CASHFLOW CHART */}
      <div className="rounded-2xl border border-zinc-200 bg-white p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="text-base font-semibold text-zinc-800">Arus kas</h2>

            <p className="mt-1 text-xs text-zinc-400">
              Pemasukan dan pengeluaran 6 bulan terakhir
            </p>
          </div>

          {/* Filter Periode Grafik */}
          <div className="relative">
            <select
              value={period}
              onChange={(e) => setPeriod(e.target.value)}
              className="cursor-pointer appearance-none rounded-lg border border-zinc-200 bg-white py-1.5 pl-3 pr-8 text-xs font-medium text-zinc-700 outline-none transition hover:border-zinc-300 focus:border-emerald-500"
            >
              <option value="6 bulan">6 bulan</option>
              <option value="5 bulan">5 bulan</option>
              <option value="3 bulan">3 bulan</option>
            </select>

            <ChevronDown
              size={13}
              className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-500"
            />
          </div>
        </div>

        {/* Chart Legend */}
        <div className="mt-5 flex items-center gap-5">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-sm bg-[#26866c]" />
            <span className="text-[11px] text-zinc-400">Pemasukan</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-sm bg-[#e4a28b]" />
            <span className="text-[11px] text-zinc-400">Pengeluaran</span>
          </div>

          <span className="ml-auto text-[10px] text-zinc-400">
            Dalam juta rupiah
          </span>
        </div>

        {/* Chart Visualization */}
        <div className="mt-5 flex">
          {/* Chart Y Axis */}
          <div className="flex h-42.5 w-7 shrink-0 flex-col justify-between text-[10px] text-zinc-400">
            {[15, 10, 5, 0].map((value) => (
              <span key={value}>{value}</span>
            ))}
          </div>

          <div className="relative min-w-0 flex-1">
            {/* Chart Grid Lines */}
            <div className="absolute inset-0 flex flex-col justify-between">
              {[0, 1, 2, 3].map((line) => (
                <div key={line} className="w-full border-t border-zinc-100" />
              ))}
            </div>

            {/* Chart Bars */}
            <div className="relative flex h-42.5 items-end justify-around gap-2">
              {filteredCashflow.map((item) => (
                <div
                  key={item.month}
                  tabIndex={0}
                  onMouseEnter={() => setHoveredMonth(item.month)}
                  onMouseLeave={() => setHoveredMonth(null)}
                  onFocus={() => setHoveredMonth(item.month)}
                  onBlur={() => setHoveredMonth(null)}
                  onClick={() =>
                    setHoveredMonth((prev) =>
                      prev === item.month ? null : item.month,
                    )
                  }
                  className="relative flex h-full min-w-0 flex-1 cursor-pointer flex-col items-center justify-end outline-none"
                >
                  {/* Tooltip Interaktif (muncul saat hover / fokus / tap) */}
                  {hoveredMonth === item.month && (
                    <div
                      className="pointer-events-none absolute left-1/2 z-20 w-max min-w-32.5 -translate-x-1/2 rounded-lg border border-zinc-200 bg-white px-3 py-2 shadow-lg"
                      style={{
                        bottom: `calc(${(Math.max(item.income, item.expense) / maxValue) * 100}% + 8px)`,
                      }}
                    >
                      <p className="mb-1.5 text-[10px] font-semibold text-zinc-800">
                        {item.month} 2026
                      </p>

                      <div className="space-y-1">
                        <div className="flex items-center justify-between gap-4">
                          <span className="flex items-center gap-1.5 text-[10px] text-zinc-500">
                            <span className="h-2 w-2 rounded-sm bg-[#26866c]" />
                            Pemasukan
                          </span>
                          <span className="text-[10px] font-medium text-emerald-700">
                            {formatJt(item.income)}
                          </span>
                        </div>

                        <div className="flex items-center justify-between gap-4">
                          <span className="flex items-center gap-1.5 text-[10px] text-zinc-500">
                            <span className="h-2 w-2 rounded-sm bg-[#e4a28b]" />
                            Pengeluaran
                          </span>
                          <span className="text-[10px] font-medium text-zinc-800">
                            {formatJt(item.expense)}
                          </span>
                        </div>

                        <div className="mt-1 flex items-center justify-between gap-4 border-t border-zinc-100 pt-1">
                          <span className="text-[10px] text-zinc-400">
                            Selisih
                          </span>
                          <span className="text-[10px] font-semibold text-zinc-800">
                            {formatJt(item.income - item.expense)}
                          </span>
                        </div>
                      </div>
                    </div>
                  )}

                  <div
                    className={`flex h-full w-full items-end justify-center gap-1 transition-opacity duration-150 ${
                      hoveredMonth && hoveredMonth !== item.month
                        ? "opacity-40"
                        : "opacity-100"
                    }`}
                  >
                    {/* Bar Pemasukan */}
                    <div
                      className="w-1/2 max-w-5.5 rounded-t-sm bg-[#26866c]"
                      style={{
                        height: `${(item.income / maxValue) * 100}%`,
                      }}
                    />

                    {/* Bar Pengeluaran */}
                    <div
                      className="w-1/2 max-w-5.5 rounded-t-sm bg-[#e4a28b]"
                      style={{
                        height: `${(item.expense / maxValue) * 100}%`,
                      }}
                    />
                  </div>

                  {/* Chart X Axis */}
                  <span
                    className={`absolute -bottom-6 text-[10px] ${
                      item.month === "Nov"
                        ? "font-semibold text-zinc-800"
                        : "text-zinc-400"
                    }`}
                  >
                    {item.month}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="h-6" />
      </div>

      {/* SUBSECTION 2B: MONTHLY BUDGET */}
      <div className="rounded-2xl border border-zinc-200 bg-white p-5">
        <div>
          <h2 className="text-base font-semibold text-zinc-800">
            Anggaran bulanan
          </h2>

          <p className="mt-1 text-xs text-zinc-400">
            Jaga pengeluaran tetap terkendali
          </p>
        </div>

        {/* Total Anggaran */}
        <div className="mt-4">
          <div className="flex flex-wrap items-baseline gap-2">
            <h3 className="text-[22px] font-bold tracking-tight text-[#203d34]">
              Rp4.050.000
            </h3>

            <span className="text-[10px] text-zinc-400">dari Rp6.000.000</span>
          </div>

          {/* Total Budget Progress */}
          <div className="mt-2 h-1.75 overflow-hidden rounded-full bg-[#edf1ef]">
            <div
              className="h-full rounded-full bg-[#26866c]"
              style={{ width: "67.5%" }}
            />
          </div>

          <div className="mt-2 flex items-center justify-between">
            <span className="text-[10px] text-zinc-400">67,5% terpakai</span>

            <span className="rounded-md bg-[#edf5f1] px-2 py-1 text-[10px] font-medium text-emerald-700">
              Masih aman
            </span>
          </div>
        </div>

        <div className="my-4 border-t border-zinc-100" />

        {/* Budget Category Progress */}
        <div className="space-y-4">
          {BUDGET_CATEGORIES_DUMMY_DATA.map((item) => (
            <div key={item.name}>
              <div className="mb-2 flex items-center justify-between gap-2">
                <span className="text-[10px] font-medium text-zinc-700">
                  {item.name}
                </span>

                <span className="text-[9px] text-zinc-400">
                  {item.used} / {item.total}
                </span>
              </div>

              {/* Category Progress Bar */}
              <div className="h-1 overflow-hidden rounded-full bg-[#edf1ef]">
                <div
                  className={`h-full rounded-full ${item.color}`}
                  style={{ width: `${item.percentage}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
