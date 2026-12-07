import { ArrowRight, Plus } from "lucide-react";
import {
  LATEST_TRANSACTIONS_DUMMY_DATA,
  SAVINGS_TARGETS_DUMMY_DATA,
} from "./data/ringkasan-dummy-data";

// =====================================================
// SECTION 3: LATEST TRANSACTIONS & SAVINGS TARGETS
// Transaksi terbaru dan target tabungan
// =====================================================
export default function TransactionsSavingsSection() {
  return (
    <section className="mt-6 grid grid-cols-1 gap-5 xl:grid-cols-[2fr_1fr]">
      {/* SUBSECTION 3A: LATEST TRANSACTIONS */}
      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white">
        <div className="flex items-center justify-between px-6 py-5">
          <div>
            <h2 className="text-lg font-semibold text-gray-800">
              Transaksi terbaru
            </h2>

            <p className="mt-1 text-xs text-gray-400">
              Setiap catatan, satu langkah lebih terencana.
            </p>
          </div>

          <button className="flex items-center gap-2 text-xs font-medium text-emerald-700 transition hover:text-emerald-900">
            Lihat semua
            <ArrowRight size={15} />
          </button>
        </div>

        {/* Transaction Table */}
        <div className="overflow-x-auto">
          <div className="min-w-162.5">
            {/* Table Header */}
            <div className="grid grid-cols-[2fr_1fr_1.3fr_1fr] bg-gray-50/80 px-6 py-3 text-[11px] font-medium text-gray-400">
              <span>Transaksi</span>
              <span>Kategori</span>
              <span>Tanggal</span>
              <span className="text-right">Jumlah</span>
            </div>

            {/* Transaction Data */}
            <div className="px-6">
              {LATEST_TRANSACTIONS_DUMMY_DATA.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.id}
                    className="grid grid-cols-[2fr_1fr_1.3fr_1fr] items-center border-b border-gray-100 py-3.5 last:border-0"
                  >
                    {/* Transaction Information */}
                    <div className="flex items-center gap-3">
                      <div
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                          item.type === "income"
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-orange-50 text-orange-700"
                        }`}
                      >
                        <Icon size={19} strokeWidth={1.8} />
                      </div>

                      <div>
                        <p className="text-xs font-medium text-gray-800">
                          {item.title}
                        </p>

                        <p className="mt-1 text-[10px] text-gray-400">
                          {item.description}
                        </p>
                      </div>
                    </div>

                    {/* Transaction Category */}
                    <span className="text-[11px] text-gray-500">
                      {item.category}
                    </span>

                    {/* Transaction Date */}
                    <span className="text-[11px] text-gray-500">
                      {item.date}
                    </span>

                    {/* Transaction Amount */}
                    <span
                      className={`text-right text-xs font-semibold ${
                        item.type === "income"
                          ? "text-emerald-700"
                          : "text-gray-800"
                      }`}
                    >
                      {item.amount}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* SUBSECTION 3B: SAVINGS TARGETS */}
      <div className="rounded-2xl border border-gray-200 bg-white p-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-gray-800">
              Target tabungan
            </h2>

            <p className="mt-1 text-xs text-gray-400">
              Sedikit lagi menuju impianmu.
            </p>
          </div>

          <button className="text-emerald-700 transition hover:text-emerald-900">
            <Plus size={20} />
          </button>
        </div>

        {/* Savings Target List */}
        <div className="mt-6 space-y-8">
          {SAVINGS_TARGETS_DUMMY_DATA.map((item) => {
            const Icon = item.icon;
            const isGreen = item.color === "emerald";

            return (
              <div key={item.id}>
                {/* Savings Information */}
                <div className="flex items-center gap-3">
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                      isGreen
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-orange-50 text-orange-600"
                    }`}
                  >
                    <Icon size={20} strokeWidth={1.8} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="text-xs font-semibold text-gray-800">
                      {item.title}
                    </h3>

                    <div className="mt-1 flex flex-wrap items-center gap-1 text-[10px]">
                      <span className="font-medium text-gray-800">
                        {item.saved}
                      </span>

                      <span className="ml-2 text-gray-400">
                        / {item.target}
                      </span>
                    </div>
                  </div>

                  {/* Savings Percentage */}
                  <span
                    className={`text-xs font-semibold ${
                      isGreen ? "text-emerald-700" : "text-orange-600"
                    }`}
                  >
                    {item.percentage}%
                  </span>
                </div>

                {/* Savings Progress Bar */}
                <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-gray-100">
                  <div
                    className={`h-full rounded-full ${
                      isGreen ? "bg-emerald-700" : "bg-[#d99b86]"
                    }`}
                    style={{ width: `${item.percentage}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Savings Footer Message */}
        <div className="mt-10 rounded-xl bg-emerald-50/80 px-4 py-3">
          <p className="text-[11px] font-medium text-emerald-800">
            Konsisten hari ini, lebih tenang esok hari.
          </p>
        </div>
      </div>
    </section>
  );
}
