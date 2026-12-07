import { outlineButtonClass } from "./settingsData";

// =====================================================
// SUBSECTION 2E: DATA & PRIVACY
// =====================================================
export default function DataPrivacyCard() {
  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-6">
      <h2 className="text-lg font-semibold text-zinc-800">Data dan privasi</h2>

      <p className="mt-1 text-xs text-zinc-500">
        Kamu memegang kendali atas datamu.
      </p>

      <p className="mt-5 text-sm font-medium text-zinc-800">
        Ekspor data keuangan
      </p>

      <p className="mt-1 text-xs text-zinc-500">
        Simpan salinan transaksi dalam format CSV.
      </p>

      <button className={`${outlineButtonClass} mt-4 w-full`}>
        Ekspor data
      </button>

      <p className="mt-4 text-[11px] text-zinc-400">
        Hanya data dari workspace pribadi ini.
      </p>
    </div>
  );
}
