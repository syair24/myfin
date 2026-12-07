import Link from "next/link";
import { ArrowRight } from "lucide-react";
import DashboardPreview from "./DashboardPreview";

// =====================================================
// SECTION 1: HERO (#beranda)
// Judul utama, tombol ajakan, dan pratinjau dashboard
// =====================================================
export default function HeroSection() {
  return (
    <section id="beranda" className="bg-[#eaf4ef] pt-17">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 lg:grid-cols-2 lg:px-10 lg:py-24">
        {/* Teks */}
        <div>
          <span className="inline-block rounded-full bg-[#d6ebe2] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wide text-[#1f8a6b]">
            Teman keuangan pribadimu
          </span>

          <h1 className="mt-6 text-4xl font-bold leading-[1.1] tracking-tight text-[#16302b] md:text-5xl lg:text-[56px]">
            Uang lebih terarah.
            <br />
            Hidup lebih tenang.
          </h1>

          <p className="mt-6 max-w-md text-base leading-relaxed text-[#6b7f78]">
            Catat pengeluaran, atur anggaran, dan wujudkan target tabunganmu.
            Mulai kebiasaan baik dari satu tempat bersama myfin.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/register"
              className="inline-flex items-center gap-2 rounded-lg bg-[#1f8a6b] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#197459]"
            >
              Mulai sekarang
              <ArrowRight size={16} />
            </Link>

            <a
              href="#fitur"
              className="rounded-lg border border-[#dfe7e4] bg-white px-6 py-3.5 text-sm font-semibold text-[#16302b] transition hover:bg-[#f6f8f7]"
            >
              Jelajahi fitur
            </a>
          </div>

          <p className="mt-6 text-xs text-[#6b7f78]">
            Catat dengan sadar. Rencanakan dengan tenang.
          </p>
        </div>

        {/* Pratinjau dashboard */}
        <DashboardPreview />
      </div>
    </section>
  );
}
