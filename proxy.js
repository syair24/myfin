import { NextResponse } from "next/server";

// =====================================================
// DAFTAR HALAMAN (edit di sini kalau tambah halaman baru)
// =====================================================

// Hanya untuk yang BELUM login (yang sudah login dilempar keluar)
const AUTH_PAGES = ["/login", "/register", "/lupa-sandi"];

// Boleh dibuka siapa saja
const PUBLIC_PAGES = ["/syarat", "/privasi", "/bantuan"];

// Halaman aplikasi, wajib login (termasuk semua sub-halamannya)
const APP_PAGES = [
  "/ringkasan",
  "/pengaturan",
  "/transaksi",
  "/anggaran",
  "/laporan",
  "/tabungan",
];

const isIn = (list, path) =>
  list.some((p) => path === p || path.startsWith(p + "/"));

export function proxy(req) {
  const { pathname } = req.nextUrl;

  // Hanya cek ada/tidaknya cookie (ringan). Validasi sesi sungguhan ada di layout.
  const hasSession = req.cookies.has("session");

  const go = (path) => NextResponse.redirect(new URL(path, req.url));

  // Halaman utama: arahkan sesuai status login
  // Halaman utama: bebas diakses siapa saja
  if (pathname === "/") return NextResponse.next();

  // Halaman publik: bebas
  if (isIn(PUBLIC_PAGES, pathname)) return NextResponse.next();

  // Halaman login/register: sudah login tidak boleh masuk
  if (isIn(AUTH_PAGES, pathname)) {
    return hasSession ? go("/ringkasan") : NextResponse.next();
  }

  // Halaman aplikasi: wajib login
  if (isIn(APP_PAGES, pathname)) {
    return hasSession ? NextResponse.next() : go("/login");
  }

  // URL tidak dikenal: kembalikan ke tempat yang sesuai
  return go(hasSession ? "/ringkasan" : "/login");
}

export const config = {
  // Lewati API, file internal Next.js, dan file statis (gambar, ikon, dll.)
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|.*\\..*).*)"],
};
