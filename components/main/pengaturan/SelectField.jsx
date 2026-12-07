"use client";

import { ChevronDown } from "lucide-react";
import { fieldClass } from "./settingsData";

// =====================================================
// REUSABLE: SELECT FIELD
// Dropdown dengan label dan ikon chevron
// =====================================================
export default function SelectField({ label, value, options, onChange }) {
  return (
    <div className="space-y-2">
      <label className="text-xs font-medium text-zinc-700">{label}</label>

      <div className="relative">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={`${fieldClass} cursor-pointer appearance-none pr-9`}
        >
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>

        <ChevronDown
          size={16}
          className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500"
        />
      </div>
    </div>
  );
}
