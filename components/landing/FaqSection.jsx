// =====================================================
// DUMMY DATA: PERTANYAAN UMUM
// =====================================================
const FAQS = [
  {
    q: "Apa itu myfin?",
    a: "myfin adalah aplikasi pengelolaan keuangan pribadi untuk mencatat transaksi, mengatur anggaran, memantau tabungan, dan membaca laporan keuangan.",
  },
  {
    q: "Apakah cocok untuk pemula?",
    a: "Ya. Mulai dari mencatat pemasukan dan pengeluaran sehari-hari, lalu gunakan anggaran dan target tabungan saat kamu sudah siap.",
  },
  {
    q: "Apa yang bisa dilihat di dashboard?",
    a: "Ringkasan saldo, pemasukan, pengeluaran, arus kas, anggaran bulanan, transaksi terbaru, dan progres target tabunganmu.",
  },
];

// =====================================================
// SECTION 6: PERTANYAAN UMUM (#faq)
// =====================================================
export default function FaqSection() {
  return (
    <section id="faq" className="scroll-mt-17 bg-white">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 lg:grid-cols-[1fr_1.4fr] lg:px-10">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-widest text-[#1f8a6b]">
            Pertanyaan umum
          </p>

          <h2 className="mt-4 text-3xl font-bold leading-snug tracking-tight text-[#16302b] md:text-4xl">
            Kenalan dulu,
            <br />
            baru mulai.
          </h2>

          <p className="mt-4 text-sm text-[#6b7f78]">
            Beberapa hal yang perlu kamu tahu tentang myfin.
          </p>
        </div>

        <div>
          {FAQS.map((item) => (
            <div
              key={item.q}
              className="border-b border-[#eef3f1] py-6 first:pt-0"
            >
              <h3 className="text-sm font-semibold text-[#16302b]">{item.q}</h3>
              <p className="mt-3 text-xs leading-relaxed text-[#6b7f78]">
                {item.a}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
