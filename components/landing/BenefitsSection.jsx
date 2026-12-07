// =====================================================
// DUMMY DATA: MANFAAT
// =====================================================
const BENEFITS = [
  {
    no: "01",
    title: "Tahu ke mana uangmu pergi",
    description:
      "Lihat pemasukan dan pengeluaran dengan jelas, tanpa menebak-nebak sisa uang di akhir bulan.",
  },
  {
    no: "02",
    title: "Belanja lebih terkendali",
    description:
      "Tentukan batas per kategori dan pantau pemakaiannya agar kebutuhan tetap jadi prioritas.",
  },
  {
    no: "03",
    title: "Rencana jadi lebih nyata",
    description:
      "Pecah impian menjadi target tabungan dan lihat progres kecilmu terus bertumbuh.",
  },
];

// =====================================================
// SECTION 2: MANFAAT (#manfaat)
// =====================================================
export default function BenefitsSection() {
  return (
    <section id="manfaat" className="scroll-mt-17 bg-white">
      <div className="mx-auto max-w-6xl px-6 py-20 lg:px-10">
        <p className="text-[10px] font-semibold uppercase tracking-widest text-[#1f8a6b]">
          Kenapa myfin
        </p>

        <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#16302b] md:text-4xl">
          Bukan sekadar mencatat angka.
        </h2>

        <p className="mt-4 text-sm text-[#6b7f78]">
          Kenali kebiasaanmu hari ini untuk keputusan keuangan yang lebih baik
          besok.
        </p>

        <div className="mt-12 grid gap-10 md:grid-cols-3">
          {BENEFITS.map((item) => (
            <div key={item.no}>
              <p className="text-xs font-medium text-[#1f8a6b]">{item.no}</p>
              <h3 className="mt-6 text-lg font-semibold text-[#16302b]">
                {item.title}
              </h3>
              <p className="mt-4 text-xs leading-relaxed text-[#6b7f78]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
