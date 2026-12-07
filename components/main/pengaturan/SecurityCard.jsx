import { outlineButtonClass } from "./settingsData";

// =====================================================
// SUBSECTION 2C: ACCOUNT SECURITY
// =====================================================
export default function SecurityCard() {
  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-6">
      <h2 className="text-lg font-semibold text-zinc-800">Keamanan akun</h2>

      <p className="mt-1 text-xs text-zinc-500">
        Jaga akses ke informasi keuanganmu.
      </p>

      <div className="my-5 border-t border-zinc-100" />

      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-zinc-800">Kata sandi</p>

          <p className="mt-1 text-xs text-zinc-500">
            Gunakan kata sandi yang kuat dan unik.
          </p>
        </div>

        <button className={outlineButtonClass}>Ubah kata sandi</button>
      </div>
    </div>
  );
}
