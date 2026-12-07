// =====================================================
// DUMMY DATA 1: PREFERENCES OPTIONS
// Untuk: dropdown Preferensi Aplikasi
// =====================================================
export const PREFERENCE_OPTIONS_DUMMY_DATA = {
  language: ["Bahasa Indonesia", "English"],
  currency: ["IDR — Rupiah Indonesia", "USD — US Dollar"],
  dateFormat: ["DD/MM/YYYY", "MM/DD/YYYY", "YYYY-MM-DD"],
  theme: ["Terang", "Gelap", "Ikuti sistem"],
};

// =====================================================
// DUMMY DATA 2: NOTIFICATION SETTINGS
// Untuk: daftar toggle Notifikasi
// =====================================================
export const NOTIFICATION_SETTINGS_DUMMY_DATA = [
  {
    id: "reminder",
    title: "Pengingat mencatat",
    description: "Ingatkan catat transaksi setiap hari.",
    enabled: true,
  },
  {
    id: "budget",
    title: "Peringatan anggaran",
    description: "Saat pengeluaran mendekati batas.",
    enabled: true,
  },
  {
    id: "monthly",
    title: "Ringkasan bulanan",
    description: "Kirim laporan melalui email.",
    enabled: false,
  },
  {
    id: "savings",
    title: "Progres target tabungan",
    description: "Kabar pencapaian tujuanmu.",
    enabled: true,
  },
];

// =====================================================
// DUMMY DATA 3: PROFILE
// Untuk: form Profil Akun (nilai awal & daftar field)
// =====================================================
export const PROFILE_DUMMY_DATA = {
  fullName: "",
  username: "",
  email: "",
};

export const PROFILE_FIELDS_DUMMY_DATA = [
  {
    key: "fullName",
    label: "Nama lengkap",
    type: "text",
    placeholder: "Masukkan nama lengkap",
  },
  {
    key: "username",
    label: "Username",
    type: "text",
    placeholder: "Pilih username",
  },
  {
    key: "email",
    label: "Alamat email",
    type: "email",
    placeholder: "Tambahkan alamat email",
    fullWidth: true,
  },
];

// Style bersama untuk input & dropdown
export const fieldClass =
  "h-11 w-full rounded-xl border border-zinc-200 bg-white px-3 text-sm text-zinc-700 outline-none transition placeholder:text-zinc-400 hover:border-zinc-300 focus:border-emerald-500";

// Style bersama untuk tombol outline
export const outlineButtonClass =
  "h-10 cursor-pointer rounded-xl border border-zinc-200 bg-white px-4 text-xs font-medium text-zinc-700 transition hover:bg-zinc-50";
