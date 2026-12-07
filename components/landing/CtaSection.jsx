import Link from "next/link";
import { ArrowRight } from "lucide-react";

// =====================================================
// SECTION 7: CTA PENUTUP
// Ajakan terakhir untuk daftar atau masuk
// =====================================================
export default function CtaSection() {
  return (
    <section className="bg-[#eaf4ef]">
      <div className="mx-auto max-w-3xl px-6 py-20 text-center">
        <h2 className="text-3xl font-bold leading-snug tracking-tight text-[#16302b] md:text-4xl">
          Langkah kecil hari ini.
          <br />
          Lebih tenang di kemudian hari.
        </h2>

        <p className="mt-5 text-sm text-[#6b7f78]">
          Mulai catat keuanganmu dan beri arah untuk setiap rencana.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/register"
            className="inline-flex items-center gap-2 rounded-lg bg-[#1f8a6b] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#197459]"
          >
            Daftar sekarang
            <ArrowRight size={16} />
          </Link>

          <Link
            href="/login"
            className="rounded-lg border border-[#dfe7e4] bg-white px-6 py-3.5 text-sm font-semibold text-[#1f8a6b] transition hover:bg-[#f6f8f7]"
          >
            Sudah punya akun? Masuk
          </Link>
        </div>
      </div>
    </section>
  );
}
