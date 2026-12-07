import Link from "next/link";
import LoginForm from "./LoginForm";

export default function LoginPanel() {
  return (
    <section className="flex flex-1 flex-col px-6 py-6 sm:px-10">
      <header className="flex items-center justify-between">
        <p className="text-xl font-bold tracking-tight text-[#1f8a6b] lg:invisible">
          myfin
        </p>
        <Link
          href="/bantuan"
          className="text-xs font-medium text-[#1f8a6b] hover:underline"
        >
          Pusat bantuan
        </Link>
      </header>

      <div className="flex flex-1 items-center justify-center py-10">
        <div className="w-full max-w-67.5 sm:max-w-90">
          <h2 className="text-2xl font-bold tracking-tight">
            Selamat datang kembali
          </h2>
          <p className="mt-3 text-xs text-[#6b7f78]">
            Masuk untuk melanjutkan rencana keuanganmu.
          </p>

          <LoginForm />

          <p className="mt-8 text-center text-xs text-[#6b7f78]">
            Belum punya akun?{" "}
            <Link
              href="/register"
              className="font-semibold text-[#1f8a6b] hover:underline"
            >
              Daftar sekarang
            </Link>
          </p>
        </div>
      </div>

      <footer className="flex items-center justify-between text-[11px] text-[#6b7f78]">
        <span>© 2026 myfin</span>
        <Link href="/privasi" className="hover:underline">
          Kebijakan privasi
        </Link>
      </footer>
    </section>
  );
}
