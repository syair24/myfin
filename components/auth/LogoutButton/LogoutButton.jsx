"use client";

import { useRouter } from "next/navigation";

export default function LogoutButton() {
  const router = useRouter();

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
    router.refresh();
  }

  return (
    <button
      onClick={logout}
      className="h-10 rounded-lg bg-[#1f8a6b] px-5 text-xs font-semibold text-white transition hover:bg-[#197459]"
    >
      Keluar
    </button>
  );
}
