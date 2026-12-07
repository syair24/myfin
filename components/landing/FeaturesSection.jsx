import { ShieldCheck, Sparkles, Plus } from "lucide-react";

// =====================================================
// DUMMY DATA: PRATINJAU FITUR
// =====================================================
const BUDGET_ITEMS = [
  { name: "Makan & minum", amount: "Rp1,5 jt / Rp2 jt", value: 75, color: "bg-[#1f8a6b]" },
  { name: "Belanja", amount: "Rp850 rb / Rp1,5 jt", value: 57, color: "bg-[#e8a898]" },
  { name: "Transportasi", amount: "Rp700 rb / Rp1 jt", value: 70, color: "bg-[#9db8ae]" },
];

// =====================================================
// SUBSECTION: KARTU PRATINJAU ANGGARAN
// =====================================================
function BudgetPreview() {
  return (
    <div className="rounded-xl bg-[#eaf4ef] p-6">
      <div className="rounded-xl bg-white p-5 shadow-sm">
        <p className="text-sm font-semibold text-[#16302b]">Anggaran bulanan</p>
        <p className="mt-1 text-[10px] text-[#6b7f78]">
          Jaga pengeluaran tetap terkendali
        </p>

        <p className="mt-4 text-2xl font-bold tracking-tight text-[#16302b]">
          Rp4.050.000
          <span className="ml-2 text-[10px] font-normal text-[#6b7f78]">
            dari Rp6.000.000
          </span>
        </p>

        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-[#eef3f1]">
          <div className="h-full w-[67.5%] rounded-full bg-[#1f8a6b]" />
        </div>

        <div className="mt-2 flex items-center justify-between">
          <span className="text-[10px] text-[#6b7f78]">67,5% terpakai</span>
          <span className="rounded-md bg-[#eaf4ef] px-2.5 py-1 text-[10px] font-medium text-[#1f8a6b]">
            Masih aman
          </span>
        </div>

        <div className="mt-4 space-y-3 border-t border-[#eef3f1] pt-4">
          {BUDGET_ITEMS.map((item) => (
            <div key={item.name}>
              <div className="flex justify-between text-[10px]">
                <span className="font-medium text-[#16302b]">{item.name}</span>
                <span className="text-[#6b7f78]">{item.amount}</span>
              </div>
              <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-[#eef3f1]">
                <div
                  className={`h-full rounded-full ${item.color}`}
                  style={{ width: `${item.value}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// =====================================================
// SUBSECTION: KARTU PRATINJAU TARGET TABUNGAN
// =====================================================
function GoalsPreview() {
  return (
    <div className="rounded-xl bg-[#eaf4ef] p-6">
      <div className="rounded-xl bg-white p-5 shadow-sm">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm font-semibold text-[#16302b]">Target tabungan</p>
            <p className="mt-1 text-[10px] text-[#6b7f78]">
              Sedikit lagi menuju impianmu.
            </p>
          </div>
          <Plus size={16} className="text-[#1f8a6b]" />
        </div>

        {/* Dana darurat */}
        <div className="mt-5 flex items-center gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#eaf4ef] text-[#1f8a6b]">
            <ShieldCheck size={16} />
          </span>
          <div className="flex-1">
            <div className="flex justify-between text-[11px]">
              <span className="font-medium text-[#16302b]">Dana darurat</span>
              <span className="font-medium text-[#1f8a6b]">75%</span>
            </div>
            <p className="text-[9px] text-[#6b7f78]">
              <span className="font-medium text-[#16302b]">Rp7.500.000</span> / Rp10.000.000
            </p>
          </div>
        </div>
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[#eef3f1]">
          <div className="h-full w-3/4 rounded-full bg-[#1f8a6b]" />
        </div>

        {/* Liburan */}
        <div className="mt-5 flex items-center gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#fbeee9] text-[#e0806a]">
            <Sparkles size={16} />
          </span>
          <div className="flex-1">
            <div className="flex justify-between text-[11px]">
              <span className="font-medium text-[#16302b]">Liburan akhir tahun</span>
              <span className="font-medium text-[#e0806a]">30%</span>
            </div>
            <p className="text-[9px] text-[#6b7f78]">
              <span className="font-medium text-[#16302b]">Rp2.400.000</span> / Rp8.000.000
            </p>
          </div>
        </div>
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[#eef3f1]">
          <div className="h-full w-[30%] rounded-full bg-[#e8a898]" />
        </div>

        <p className="mt-5 rounded-lg bg-[#eaf4ef] px-3 py-2.5 text-[10px] text-[#1f8a6b]">
          Konsisten hari ini, lebih tenang esok hari.
        </p>
      </div>
    </div>
  );
}

// =====================================================
// SECTION 3: FITUR (#fitur)
// =====================================================
export default function FeaturesSection() {
  return (
    <section id="fitur" className="scroll-mt-17 bg-[#f6f8f7]">
      <div className="mx-auto max-w-6xl px-6 py-20 lg:px-10">
        <p className="text-[10px] font-semibold uppercase tracking-widest text-[#1f8a6b]">
          Fitur utama
        </p>

        <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#16302b] md:text-4xl">
          Satu tempat untuk setiap rencana.
        </h2>

        <p className="mt-4 text-sm text-[#6b7f78]">
          Dari pengeluaran sehari-hari sampai tujuan besar yang sedang kamu
          perjuangkan.
        </p>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {/* 01 Anggaran */}
          <div className="rounded-2xl border border-[#e6eeea] bg-white p-6">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-[#1f8a6b]">
              01 / Anggaran
            </p>
            <h3 className="mt-5 text-xl font-semibold text-[#16302b]">
              Beri batas, bukan batasan.
            </h3>
            <p className="mt-3 text-xs leading-relaxed text-[#6b7f78]">
              Atur anggaran makan, belanja, dan transportasi. Ketahui sisa ruang
              belanjamu sebelum mengambil keputusan.
            </p>
            <div className="mt-6">
              <BudgetPreview />
            </div>
          </div>

          {/* 02 Target tabungan */}
          <div className="rounded-2xl border border-[#e6eeea] bg-white p-6">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-[#1f8a6b]">
              02 / Target tabungan
            </p>
            <h3 className="mt-5 text-xl font-semibold text-[#16302b]">
              Sedikit demi sedikit, makin dekat.
            </h3>
            <p className="mt-3 text-xs leading-relaxed text-[#6b7f78]">
              Siapkan dana darurat atau liburan impian. Tentukan target dan
              pantau pencapaiannya secara bertahap.
            </p>
            <div className="mt-6">
              <GoalsPreview />
            </div>
          </div>

          {/* 03 Transaksi */}
          <div className="rounded-2xl border border-[#e6eeea] bg-white p-6">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-[#1f8a6b]">
              03 / Transaksi
            </p>
            <h3 className="mt-5 text-xl font-semibold text-[#16302b]">
              Setiap transaksi punya cerita.
            </h3>
            <p className="mt-3 text-xs leading-relaxed text-[#6b7f78]">
              Catat pemasukan dan pengeluaran, pilih kategori, lalu temukan
              kembali riwayatnya dengan mudah.
            </p>
          </div>

          {/* 04 Laporan */}
          <div className="rounded-2xl border border-[#e6eeea] bg-white p-6">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-[#1f8a6b]">
              04 / Laporan
            </p>
            <h3 className="mt-5 text-xl font-semibold text-[#16302b]">
              Lihat pola, tentukan langkah.
            </h3>
            <p className="mt-3 text-xs leading-relaxed text-[#6b7f78]">
              Baca ringkasan bulanan dan tren arus kas untuk mengevaluasi
              keuanganmu.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
