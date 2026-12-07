// =====================================================
// DUMMY DATA: LANGKAH PEMAKAIAN
// =====================================================
const STEPS = [
  {
    no: "Langkah 01",
    title: "Buat akunmu",
    description:
      "Daftar, lengkapi profil, dan mulai kenali kondisi keuanganmu dari dashboard.",
  },
  {
    no: "Langkah 02",
    title: "Catat dan rencanakan",
    description:
      "Tambahkan transaksi harian, lalu susun anggaran sesuai kebutuhanmu.",
  },
  {
    no: "Langkah 03",
    title: "Pantau dan bertumbuh",
    description:
      "Cek laporan dan progres tabungan. Sesuaikan rencana seiring perjalananmu.",
  },
];

// =====================================================
// SECTION 4: CARA PAKAI (#cara-pakai)
// =====================================================
export default function HowItWorksSection() {
  return (
    <section id="cara-pakai" className="scroll-mt-17 bg-white">
      <div className="mx-auto max-w-6xl px-6 py-20 lg:px-10">
        <p className="text-[10px] font-semibold uppercase tracking-widest text-[#1f8a6b]">
          Cara pakai
        </p>

        <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#16302b] md:text-4xl">
          Mulai sederhana. Bangun kebiasaan baik.
        </h2>

        <p className="mt-4 text-sm text-[#6b7f78]">
          Tidak perlu menunggu paham keuangan untuk mulai merapikannya.
        </p>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {STEPS.map((step) => (
            <div key={step.no} className="rounded-xl bg-[#eaf4ef] p-6">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-[#1f8a6b]">
                {step.no}
              </p>
              <h3 className="mt-5 text-lg font-semibold text-[#16302b]">
                {step.title}
              </h3>
              <p className="mt-3 text-xs leading-relaxed text-[#6b7f78]">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
