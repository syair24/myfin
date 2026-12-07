"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

// =====================================================
// SUBSECTION 2F: ACCOUNT SESSION
// Tombol keluar dari akun
// =====================================================
export default function SessionCard() {
  const router = useRouter();
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const handleLogout = async () => {
    setIsLoggingOut(true);
    try {
      // Minta server menghapus sesi di database dan cookie
      await fetch("/api/auth/logout", { method: "POST" });
    } finally {
      // Apa pun hasilnya, arahkan ke login
      router.push("/login");
      router.refresh();
    }
  };

  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-6">
      <h2 className="text-lg font-semibold text-zinc-800">Sesi akun</h2>

      <p className="mt-1 text-xs text-zinc-500">
        Selesai mengatur keuangan hari ini?
      </p>

      <button
        onClick={handleLogout}
        disabled={isLoggingOut}
        className="mt-4 h-10 w-full cursor-pointer rounded-xl border border-zinc-200 bg-white px-4 text-xs font-medium text-zinc-700 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isLoggingOut ? "Keluar..." : "Keluar dari akun"}
      </button>

      <p className="mt-4 text-[11px] text-zinc-400">
        Data yang tersimpan tetap aman di akunmu.
      </p>
    </div>
  );
}
