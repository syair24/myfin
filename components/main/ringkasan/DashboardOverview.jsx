import { CalendarDays, ChevronDown, Plus } from "lucide-react";
import { DASHBOARD_STATS_DUMMY_DATA } from "./data/ringkasan-dummy-data";

// =====================================================
// SECTION 1: DASHBOARD OVERVIEW
// Header halaman dan kartu statistik
// =====================================================
export default function DashboardOverview() {
  return (
    <section className="w-full space-y-6">
      {/* Dashboard Header */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold tracking-tight text-primary md:text-3xl">
            Keuangan lebih terarah.
          </h1>

          <p className="text-sm text-zinc-600">
            Kenali arus uangmu, wujudkan rencana besarmu.
          </p>
        </div>

        {/* Header Actions */}
        <div className="flex flex-wrap items-center gap-3">
          <button className="flex h-10 cursor-pointer items-center gap-2 rounded-xl border border-zinc-200 bg-white px-3 text-sm text-zinc-700 transition hover:bg-zinc-50">
            <CalendarDays size={17} className="text-zinc-500" />
            <span>November 2026</span>
            <ChevronDown size={15} className="text-zinc-400" />
          </button>

          <button className="flex h-10 cursor-pointer items-center gap-2 rounded-xl bg-primary px-4 text-sm font-medium text-white transition hover:bg-primary-hover">
            <Plus size={18} />
            <span>Tambah transaksi</span>
          </button>
        </div>
      </div>

      {/* Dashboard Statistics Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {DASHBOARD_STATS_DUMMY_DATA.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className={`flex min-h-34 flex-col justify-between rounded-2xl border p-5 transition ${
                item.type === "balance"
                  ? "border-primary bg-primary text-white"
                  : "border-zinc-200 bg-white text-primary"
              }`}
            >
              <div className="flex items-center justify-between">
                <p
                  className={`text-sm ${
                    item.type === "balance"
                      ? "text-emerald-100/80"
                      : "text-zinc-500"
                  }`}
                >
                  {item.title}
                </p>

                <div
                  className={`flex h-9 w-9 items-center justify-center rounded-xl ${
                    item.type === "balance"
                      ? "bg-white/10 text-emerald-100"
                      : item.type === "income"
                        ? "bg-emerald-50 text-primary"
                        : "bg-orange-50 text-orange-600"
                  }`}
                >
                  <Icon size={19} strokeWidth={2} />
                </div>
              </div>

              <h2 className="text-2xl font-bold tracking-tight md:text-3xl">
                {item.amount}
              </h2>

              <p
                className={`text-xs ${
                  item.type === "balance" ? "text-primary" : "text-zinc-500"
                }`}
              >
                {item.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
