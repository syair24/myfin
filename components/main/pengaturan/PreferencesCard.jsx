"use client";

import { useState } from "react";
import SelectField from "./SelectField";
import { PREFERENCE_OPTIONS_DUMMY_DATA } from "./settingsData";

// =====================================================
// SUBSECTION 2B: APP PREFERENCES
// =====================================================
export default function PreferencesCard() {
  // State preferensi aplikasi
  const [language, setLanguage] = useState("Bahasa Indonesia");
  const [currency, setCurrency] = useState("IDR — Rupiah Indonesia");
  const [dateFormat, setDateFormat] = useState("DD/MM/YYYY");
  const [theme, setTheme] = useState("Terang");

  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-6">
      <h2 className="text-lg font-semibold text-zinc-800">
        Preferensi aplikasi
      </h2>

      <p className="mt-1 text-xs text-zinc-500">
        Tampilan dan format yang paling nyaman untukmu.
      </p>

      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <SelectField
          label="Bahasa"
          value={language}
          options={PREFERENCE_OPTIONS_DUMMY_DATA.language}
          onChange={setLanguage}
        />

        <SelectField
          label="Mata uang utama"
          value={currency}
          options={PREFERENCE_OPTIONS_DUMMY_DATA.currency}
          onChange={setCurrency}
        />

        <SelectField
          label="Format tanggal"
          value={dateFormat}
          options={PREFERENCE_OPTIONS_DUMMY_DATA.dateFormat}
          onChange={setDateFormat}
        />

        <SelectField
          label="Tampilan"
          value={theme}
          options={PREFERENCE_OPTIONS_DUMMY_DATA.theme}
          onChange={setTheme}
        />
      </div>
    </div>
  );
}
