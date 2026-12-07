"use client";

import { useState } from "react";
import {
  PROFILE_DUMMY_DATA,
  PROFILE_FIELDS_DUMMY_DATA,
  fieldClass,
} from "./settingsData";

// =====================================================
// SUBSECTION 2A: ACCOUNT PROFILE
// =====================================================
export default function ProfileCard() {
  // State profil akun (draft = isian form, saved = data terakhir diperbarui)
  const [profile, setProfile] = useState(PROFILE_DUMMY_DATA);
  const [savedProfile, setSavedProfile] = useState(PROFILE_DUMMY_DATA);
  const [isProfileUpdated, setIsProfileUpdated] = useState(false);

  // Tombol Batal & Perbarui aktif hanya jika ada perubahan
  const isProfileChanged = Object.keys(profile).some(
    (key) => profile[key] !== savedProfile[key],
  );

  const handleProfileChange = (field, value) => {
    setProfile((prev) => ({ ...prev, [field]: value }));
  };

  // Batal: kembalikan isian ke data terakhir diperbarui
  const handleProfileCancel = () => {
    setProfile(savedProfile);
  };

  // Perbarui: simpan isian sebagai data terbaru
  const handleProfileUpdate = () => {
    setSavedProfile(profile);
    setIsProfileUpdated(true);
    setTimeout(() => setIsProfileUpdated(false), 2000);
  };

  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-6">
      <h2 className="text-lg font-semibold text-zinc-800">Profil akun</h2>

      <p className="mt-1 text-xs text-zinc-500">
        Informasi dasar untuk akun pribadimu.
      </p>

      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {PROFILE_FIELDS_DUMMY_DATA.map((field) => (
          <div
            key={field.key}
            className={`space-y-2 ${field.fullWidth ? "sm:col-span-2" : ""}`}
          >
            <label
              htmlFor={`profile-${field.key}`}
              className="text-xs font-medium text-zinc-700"
            >
              {field.label}
            </label>

            <input
              id={`profile-${field.key}`}
              type={field.type}
              value={profile[field.key]}
              onChange={(e) => handleProfileChange(field.key, e.target.value)}
              placeholder={field.placeholder}
              className={fieldClass}
            />
          </div>
        ))}
      </div>

      {/* Profile Actions */}
      <div className="mt-5 flex flex-wrap items-center justify-end gap-3">
        {isProfileUpdated && (
          <span className="mr-auto text-xs font-medium text-primary">
            Profil berhasil diperbarui.
          </span>
        )}

        <button
          onClick={handleProfileCancel}
          disabled={!isProfileChanged}
          className="h-10 cursor-pointer rounded-xl border border-zinc-200 bg-white px-5 text-xs font-medium text-zinc-700 transition hover:bg-zinc-50 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-white"
        >
          Batal
        </button>

        <button
          onClick={handleProfileUpdate}
          disabled={!isProfileChanged}
          className="h-10 cursor-pointer rounded-xl bg-primary px-5 text-xs font-medium text-white transition hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-primary"
        >
          Perbarui
        </button>
      </div>

      <div className="my-5 border-t border-zinc-100" />

      {/* Workspace */}
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-zinc-800">Workspace pribadi</p>

          <p className="mt-1 text-xs text-zinc-500">
            Ruang untuk mengatur keuangan sehari-hari.
          </p>
        </div>

        <span className="rounded-md bg-[#edf5f1] px-3 py-1 text-[11px] font-medium text-primary">
          Gratis
        </span>
      </div>
    </div>
  );
}
