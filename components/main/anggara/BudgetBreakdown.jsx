import { ArrowRight } from "lucide-react";
import {
  BUDGET_CATEGORIES_DUMMY_DATA,
  BUDGET_TOTAL_ALLOCATION,
  BUDGET_STATUS_STYLES,
  BUDGET_USAGE_DUMMY_DATA,
  BUDGET_NOTES_DUMMY_DATA,
} from "./data/anggaran-dummy-data";

// 56.7 -> "56,7"
const formatPercent = (value) => String(value).replace(".", ",");

// =====================================================
// SECTION 2: BUDGET BREAKDOWN
// Anggaran per kategori, pemakaian, dan catatan anggaran
// =====================================================
export default function BudgetBreakdown() {
  return (
    <section className="mt-6 grid grid-cols-1 gap-5 xl:grid-cols-[2fr_1fr]">
      {/* SUBSECTION 2A: BUDGET PER CATEGORY */}
      <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white">
        <div className="flex items-start justify-between gap-3 px-6 py-5">
          <div>
            <h2 className="text-lg font-semibold text-zinc-800">
              Anggaran per kategori
            </h2>

            <p className="mt-1 text-xs text-zinc-500">
              Rencanakan pengeluaran sesuai prioritasmu.
            </p>
          </div>

          <span className="rounded-md bg-[#edf5f1] px-3 py-1.5 text-[11px] font-medium text-primary">
            {BUDGET_CATEGORIES_DUMMY_DATA.length} kategori
          </span>
        </div>

        <div className="overflow-x-auto">
          <div className="min-w-150">
            {/* Table Header */}
            <div className="grid grid-cols-[2fr_1.4fr_1fr] items-center gap-x-4 bg-[#f6f8f7] px-6 py-3 text-[11px] font-medium text-zinc-500">
              <span>Kategori & pemakaian</span>
              <span className="text-center">Terpakai / Anggaran</span>
              <span className="text-right">Sisa anggaran</span>
            </div>

            {/* Category Rows */}
            <div className="px-6">
              {BUDGET_CATEGORIES_DUMMY_DATA.map((item) => {
                const Icon = item.icon;
                const style = BUDGET_STATUS_STYLES[item.status];

                return (
                  <div
                    key={item.id}
                    className="grid grid-cols-[2fr_1.4fr_1fr] items-center gap-x-4 border-b border-zinc-100 py-4"
                  >
                    {/* Category Information */}
                    <div className="flex items-center gap-3">
                      <div
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${style.icon}`}
                      >
                        <Icon size={19} strokeWidth={1.8} />
                      </div>

                      <div className="min-w-0">
                        <p className="truncate text-[13px] font-semibold text-zinc-800">
                          {item.name}
                        </p>

                        <span
                          className={`mt-1 inline-block rounded-md px-2 py-0.5 text-[10px] font-medium ${style.chip}`}
                        >
                          {style.label}
                        </span>
                      </div>
                    </div>

                    {/* Category Usage */}
                    <div className="text-center">
                      <p className="text-xs font-medium text-zinc-800">
                        {item.used} / {item.total}
                      </p>

                      <p className="mt-1.5 text-[11px] text-zinc-500">
                        {formatPercent(item.percentage)}% terpakai
                      </p>
                    </div>

                    {/* Category Remaining */}
                    <p className="text-right text-[13px] font-semibold text-zinc-800">
                      {item.remaining}
                    </p>

                    {/* Category Progress Bar */}
                    <div className="col-span-3 mt-3 pl-13">
                      <div className="h-1 overflow-hidden rounded-full bg-[#edf1ef]">
                        <div
                          className={`h-full rounded-full ${style.bar}`}
                          style={{ width: `${item.percentage}%` }}
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Total Allocation */}
        <div className="flex items-center justify-between px-6 py-5">
          <span className="text-sm text-zinc-500">Total alokasi bulan ini</span>

          <span className="text-lg font-bold tracking-tight text-primary">
            {BUDGET_TOTAL_ALLOCATION}
          </span>
        </div>
      </div>

      {/* SUBSECTION 2B: BUDGET USAGE & NOTES */}
      <div className="space-y-5">
        {/* Budget Usage */}
        <div className="rounded-2xl border border-zinc-200 bg-white p-6">
          <h2 className="text-lg font-semibold text-zinc-800">
            Pemakaian anggaran
          </h2>

          <p className="mt-1 text-xs text-zinc-500">
            {BUDGET_USAGE_DUMMY_DATA.period}
          </p>

          <div className="mt-4 flex items-center justify-between gap-3">
            <h3 className="text-5xl font-bold tracking-tight text-primary">
              {formatPercent(BUDGET_USAGE_DUMMY_DATA.percentage)}%
            </h3>

            <span className="rounded-md bg-[#edf5f1] px-3 py-1.5 text-xs font-medium text-primary">
              {BUDGET_USAGE_DUMMY_DATA.statusLabel}
            </span>
          </div>

          {/* Usage Progress Bar */}
          <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-[#edf1ef]">
            <div
              className="h-full rounded-full bg-primary"
              style={{ width: `${BUDGET_USAGE_DUMMY_DATA.percentage}%` }}
            />
          </div>

          <div className="mt-5 space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="text-zinc-500">Terpakai</span>
              <span className="font-semibold text-zinc-800">
                {BUDGET_USAGE_DUMMY_DATA.used}
              </span>
            </div>

            <div className="flex items-center justify-between text-xs">
              <span className="text-zinc-500">Tersedia</span>
              <span className="font-semibold text-primary">
                {BUDGET_USAGE_DUMMY_DATA.available}
              </span>
            </div>
          </div>

          <div className="my-5 border-t border-zinc-100" />

          {/* Income Allocation */}
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs text-zinc-600">Alokasi dari pemasukan</p>

              <p className="mt-1 text-[11px] text-zinc-400">
                {BUDGET_USAGE_DUMMY_DATA.incomeAllocationNote}
              </p>
            </div>

            <span className="text-xl font-bold tracking-tight text-zinc-800">
              {BUDGET_USAGE_DUMMY_DATA.incomeAllocation}%
            </span>
          </div>
        </div>

        {/* Budget Notes */}
        <div className="rounded-2xl border border-zinc-200 bg-white p-6">
          <h2 className="text-lg font-semibold text-zinc-800">
            Catatan anggaran
          </h2>

          <p className="mt-1 text-xs text-zinc-500">
            Langkah kecil untuk lebih terkendali.
          </p>

          {/* Warning Note */}
          <div className="mt-5 rounded-xl bg-[#fbeee8] px-4 py-4">
            <p className="text-xs font-semibold text-[#c0583c]">
              {BUDGET_NOTES_DUMMY_DATA.warning.title}
            </p>

            <p className="mt-2 text-[11px] leading-relaxed text-zinc-500">
              {BUDGET_NOTES_DUMMY_DATA.warning.description}
            </p>
          </div>

          {/* Saving Note */}
          <div className="mt-6">
            <p className="text-xs font-semibold text-zinc-800">
              {BUDGET_NOTES_DUMMY_DATA.saving.title}
            </p>

            <div className="mt-3 flex items-center gap-4">
              <span className="text-3xl font-bold tracking-tight text-primary">
                {BUDGET_NOTES_DUMMY_DATA.saving.value}
              </span>

              <p className="max-w-32 text-[11px] leading-relaxed text-zinc-500">
                {BUDGET_NOTES_DUMMY_DATA.saving.description}
              </p>
            </div>
          </div>

          <div className="my-5 border-t border-zinc-100" />

          <button className="flex cursor-pointer items-center gap-2 text-xs font-medium text-primary transition hover:text-primary-hover">
            {BUDGET_NOTES_DUMMY_DATA.footerMessage}
            <ArrowRight size={14} />
          </button>
        </div>
      </div>
    </section>
  );
}
