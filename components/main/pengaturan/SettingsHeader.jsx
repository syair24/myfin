"use client";

import { useState } from "react";

// =====================================================
// SECTION 1: SETTINGS HEADER
// Judul halaman dan tombol simpan
// =====================================================
export default function SettingsHeader() {
  // State untuk umpan balik setelah tombol simpan diklik
  const [isSaved, setIsSaved] = useState(false);

  const handleSave = () => {
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  return (
    <section className="w-full space-y-6">
      {/* Settings Header */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold tracking-tight text-primary md:text-3xl">
            Pengaturan
          </h1>

          <p className="text-sm text-zinc-600">
            Sesuaikan myfin dengan cara kamu mengelola keuangan.
          </p>
        </div>

        <button
          onClick={handleSave}
          className="flex h-10 cursor-pointer items-center justify-center rounded-xl bg-primary px-6 text-sm font-medium text-white transition hover:bg-primary-hover"
        >
          {isSaved ? "Tersimpan" : "Simpan perubahan"}
        </button>
      </div>
    </section>
  );
}
