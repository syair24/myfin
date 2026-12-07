import {
  REPORT_SUMMARY_DUMMY_DATA,
  REPORT_INSIGHT_DUMMY_DATA,
} from './data/laporan-dummy-data';

// =====================================================
// SECTION 3: REPORT SUMMARY & INSIGHT
// Ringkasan periode dan insight keuangan
// =====================================================
export default function ReportSummary() {
  return (
    <section className="mt-6 grid grid-cols-1 gap-5 xl:grid-cols-[2fr_1fr]">
      {/* SUBSECTION 3A: PERIOD SUMMARY */}
      <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white">
        <div className="px-6 py-5">
          <h2 className="text-lg font-semibold text-zinc-800">
            {REPORT_SUMMARY_DUMMY_DATA.title}
          </h2>

          <p className="mt-1 text-xs text-zinc-500">
            {REPORT_SUMMARY_DUMMY_DATA.description}
          </p>
        </div>

        <div className="overflow-x-auto">
          <div className="min-w-120">
            {/* Summary Table Header */}
            <div className="grid grid-cols-[2fr_1.4fr_1fr] items-center gap-x-4 bg-[#f6f8f7] px-6 py-3 text-[11px] font-medium text-zinc-500">
              <span>Jenis</span>
              <span className="text-center">Jumlah</span>
              <span className="text-right">Dari pemasukan</span>
            </div>

            {/* Summary Rows */}
            <div className="px-6">
              {REPORT_SUMMARY_DUMMY_DATA.rows.map((item) => (
                <div
                  key={item.id}
                  className="grid grid-cols-[2fr_1.4fr_1fr] items-center gap-x-4 border-b border-zinc-100 py-4"
                >
                  <span className="text-xs font-medium text-zinc-800">
                    {item.label}
                  </span>

                  <span
                    className={`text-center text-xs font-semibold ${
                      item.type === 'negative'
                        ? 'text-[#c0583c]'
                        : 'text-primary'
                    }`}
                  >
                    {item.amount}
                  </span>

                  <span className="text-right text-xs font-medium text-zinc-800">
                    {item.percentage}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Summary Note */}
        <div className="px-6 pb-5 pt-4">
          <p className="rounded-lg bg-emerald-50 px-3 py-2 text-[11px] font-medium text-primary">
            {REPORT_SUMMARY_DUMMY_DATA.note}
          </p>
        </div>
      </div>

      {/* SUBSECTION 3B: FINANCIAL INSIGHT */}
      <div className="rounded-2xl border border-zinc-200 bg-white p-6">
        <h2 className="text-lg font-semibold text-zinc-800">
          Insight keuangan
        </h2>

        <p className="mt-1 text-xs text-zinc-500">
          Kenali pola, ambil langkah yang tepat.
        </p>

        {/* Saving Highlight */}
        <div className="mt-5 rounded-xl bg-emerald-50 px-5 py-4">
          <p className="text-2xl font-bold tracking-tight text-primary">
            {REPORT_INSIGHT_DUMMY_DATA.saving.value}
          </p>

          <p className="mt-2 text-xs leading-relaxed text-zinc-500">
            {REPORT_INSIGHT_DUMMY_DATA.saving.description}
          </p>
        </div>

        {/* Top Category */}
        <div className="mt-6">
          <p className="text-[11px] text-zinc-500">
            {REPORT_INSIGHT_DUMMY_DATA.topCategory.label}
          </p>

          <div className="mt-2 flex items-center justify-between gap-3">
            <p className="text-base font-bold tracking-tight text-zinc-800">
              {REPORT_INSIGHT_DUMMY_DATA.topCategory.name}
            </p>

            <span className="text-sm font-bold text-primary">
              {REPORT_INSIGHT_DUMMY_DATA.topCategory.percentage}
            </span>
          </div>
        </div>

        <p className="mt-5 text-xs leading-relaxed text-zinc-500">
          {REPORT_INSIGHT_DUMMY_DATA.tip}
        </p>
      </div>
    </section>
  );
}
