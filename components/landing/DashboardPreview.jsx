// =====================================================
// DUMMY DATA: PRATINJAU DASHBOARD
// Hanya tampilan contoh di hero (bukan data asli)
// =====================================================
const MENU = ["Ringkasan", "Transaksi", "Anggaran", "Target tabungan", "Laporan"];

const BARS = [
  { m: "Mei", income: 55, expense: 30 },
  { m: "Jun", income: 62, expense: 40 },
  { m: "Jul", income: 48, expense: 35 },
  { m: "Agu", income: 70, expense: 38 },
  { m: "Sep", income: 58, expense: 45 },
  { m: "Okt", income: 66, expense: 32 },
  { m: "Nov", income: 88, expense: 28 },
];

const BUDGETS = [
  { name: "Makan & minum", value: 75, color: "bg-[#1f8a6b]" },
  { name: "Belanja", value: 57, color: "bg-[#e8a898]" },
  { name: "Transportasi", value: 70, color: "bg-[#9db8ae]" },
];

const TRANSACTIONS = [
  { name: "Makan siang", cat: "Makan & minum", date: "21 Nov 2026", amount: "-Rp32.000", income: false },
  { name: "Belanja bulanan", cat: "Belanja", date: "20 Nov 2026", amount: "-Rp250.000", income: false },
  { name: "Proyek freelance", cat: "Pemasukan", date: "18 Nov 2026", amount: "+Rp1.200.000", income: true },
  { name: "Transportasi online", cat: "Transportasi", date: "18 Nov 2026", amount: "-Rp45.000", income: false },
];

const GOALS = [
  { name: "Dana darurat", percent: 75, color: "bg-[#1f8a6b]" },
  { name: "Liburan akhir tahun", percent: 30, color: "bg-[#e8a898]" },
];

// =====================================================
// DASHBOARD PREVIEW
// Tiruan tampilan dashboard myfin (dibuat dari div, tanpa gambar)
// =====================================================
export default function DashboardPreview() {
  return (
    <div>
      <div className="overflow-hidden rounded-2xl border border-[#e6eeea] bg-white shadow-sm">
        <p className="px-4 pt-3 text-[10px] text-[#6b7f78]">
          myfin / Ringkasan keuangan
        </p>

        <div className="flex p-3">
          {/* Sidebar mini */}
          <aside className="hidden w-28 shrink-0 pr-3 sm:block">
            <p className="text-sm font-bold text-[#1f8a6b]">myfin</p>
            <p className="mb-3 text-[6px] uppercase tracking-widest text-[#4b6a61]">
              Personal finance
            </p>

            <ul className="space-y-1">
              {MENU.map((item, i) => (
                <li
                  key={item}
                  className={`rounded-md px-2 py-1.5 text-[8px] ${
                    i === 0
                      ? "bg-[#eaf4ef] font-medium text-[#1f8a6b]"
                      : "text-[#6b7f78]"
                  }`}
                >
                  {item}
                </li>
              ))}
            </ul>
          </aside>

          {/* Konten */}
          <div className="min-w-0 flex-1 space-y-2 rounded-xl bg-[#f6f8f7] p-3">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-xs font-bold text-[#16302b]">
                  Keuangan lebih terarah.
                </p>
                <p className="text-[7px] text-[#6b7f78]">
                  Amati arus uangmu, wujudkan rencana besarmu.
                </p>
              </div>
              <span className="shrink-0 rounded-md bg-[#1f8a6b] px-2 py-1 text-[7px] font-medium text-white">
                + Tambah transaksi
              </span>
            </div>

            {/* Kartu ringkasan */}
            <div className="grid grid-cols-3 gap-2">
              <div className="rounded-lg bg-[#173f37] p-2 text-white">
                <p className="text-[7px] text-white/70">Total saldo</p>
                <p className="mt-1 text-[10px] font-bold">Rp18.450.000</p>
              </div>
              <div className="rounded-lg bg-white p-2">
                <p className="text-[7px] text-[#6b7f78]">Pemasukan bulan ini</p>
                <p className="mt-1 text-[10px] font-bold text-[#16302b]">Rp12.500.000</p>
              </div>
              <div className="rounded-lg bg-white p-2">
                <p className="text-[7px] text-[#6b7f78]">Pengeluaran bulan ini</p>
                <p className="mt-1 text-[10px] font-bold text-[#16302b]">Rp4.050.000</p>
              </div>
            </div>

            {/* Arus kas + anggaran */}
            <div className="grid grid-cols-[1.6fr_1fr] gap-2">
              <div className="rounded-lg bg-white p-2">
                <p className="text-[8px] font-semibold text-[#16302b]">Arus kas</p>
                <div className="mt-2 flex h-20 items-end gap-2">
                  {BARS.map((b) => (
                    <div key={b.m} className="flex flex-1 flex-col items-center gap-1">
                      <div className="flex h-16 w-full items-end justify-center gap-0.5">
                        <div
                          className="w-1.5 rounded-sm bg-[#1f8a6b]"
                          style={{ height: `${b.income}%` }}
                        />
                        <div
                          className="w-1.5 rounded-sm bg-[#e8a898]"
                          style={{ height: `${b.expense}%` }}
                        />
                      </div>
                      <span className="text-[6px] text-[#6b7f78]">{b.m}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-lg bg-white p-2">
                <p className="text-[8px] font-semibold text-[#16302b]">
                  Anggaran bulanan
                </p>
                <p className="mt-1 text-[10px] font-bold text-[#16302b]">Rp4.050.000</p>
                <div className="mt-1 h-1 overflow-hidden rounded-full bg-[#eef3f1]">
                  <div className="h-full w-[67%] rounded-full bg-[#1f8a6b]" />
                </div>
                <div className="mt-2 space-y-1.5">
                  {BUDGETS.map((b) => (
                    <div key={b.name}>
                      <p className="text-[6px] text-[#6b7f78]">{b.name}</p>
                      <div className="h-0.5 overflow-hidden rounded-full bg-[#eef3f1]">
                        <div
                          className={`h-full rounded-full ${b.color}`}
                          style={{ width: `${b.value}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Transaksi + target */}
            <div className="grid grid-cols-[1.6fr_1fr] gap-2">
              <div className="rounded-lg bg-white p-2">
                <p className="text-[8px] font-semibold text-[#16302b]">
                  Transaksi terbaru
                </p>
                <ul className="mt-1.5 space-y-1.5">
                  {TRANSACTIONS.map((t) => (
                    <li key={t.name} className="flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <p className="truncate text-[7px] font-medium text-[#16302b]">{t.name}</p>
                        <p className="text-[6px] text-[#6b7f78]">{t.cat} · {t.date}</p>
                      </div>
                      <span
                        className={`shrink-0 text-[7px] font-semibold ${
                          t.income ? "text-[#1f8a6b]" : "text-[#16302b]"
                        }`}
                      >
                        {t.amount}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-lg bg-white p-2">
                <p className="text-[8px] font-semibold text-[#16302b]">Target tabungan</p>
                <div className="mt-1.5 space-y-2">
                  {GOALS.map((g) => (
                    <div key={g.name}>
                      <div className="flex justify-between text-[6px] text-[#6b7f78]">
                        <span>{g.name}</span>
                        <span>{g.percent}%</span>
                      </div>
                      <div className="mt-0.5 h-1 overflow-hidden rounded-full bg-[#eef3f1]">
                        <div
                          className={`h-full rounded-full ${g.color}`}
                          style={{ width: `${g.percent}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <p className="mt-3 text-[11px] text-[#6b7f78]">
        Pratinjau dashboard • Data ditampilkan sebagai contoh
      </p>
    </div>
  );
}
