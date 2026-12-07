// =====================================================
// DUMMY DATA: NILAI myfin
// =====================================================
const VALUES = [
  { no: "01", text: "Jelas, bukan rumit." },
  { no: "02", text: "Kebiasaan kecil, perubahan berarti." },
  { no: "03", text: "Rencanamu, ritmemu sendiri." },
];

// =====================================================
// SECTION 5: TENTANG (#tentang)
// =====================================================
export default function AboutSection() {
  return (
    <section id="tentang" className="scroll-mt-17 bg-[#173f37] text-white">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 lg:grid-cols-2 lg:px-10">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-widest text-white/70">
            Tentang myfin
          </p>

          <h2 className="mt-5 text-3xl font-bold leading-snug tracking-tight md:text-4xl">
            Teman untuk hubungan
            <br />
            yang lebih baik
            <br />
            dengan uang.
          </h2>
        </div>

        <div>
          <h3 className="text-lg font-semibold">
            Keuangan pribadi bukan perlombaan.
          </h3>

          <p className="mt-4 text-xs leading-relaxed text-white/70">
            myfin hadir untuk membantu kamu memahami uangmu sendiri. Bukan untuk
            menghakimi pengeluaran, tetapi memberi ruang untuk belajar,
            merencanakan, dan melangkah dengan lebih sadar.
          </p>

          <ul className="mt-6 space-y-4">
            {VALUES.map((v) => (
              <li key={v.no} className="flex gap-4 text-sm">
                <span className="text-white/70">{v.no}</span>
                <span className="font-medium">{v.text}</span>
              </li>
            ))}
          </ul>

          <p className="mt-8 text-[11px] text-white/60">
            Sedikit demi sedikit, jadi lebih tenang.
          </p>
        </div>
      </div>
    </section>
  );
}
