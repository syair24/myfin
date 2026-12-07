"use client";

import { useState } from "react";
import ToggleSwitch from "./ToggleSwitch";
import { NOTIFICATION_SETTINGS_DUMMY_DATA } from "./settingsData";

// =====================================================
// SUBSECTION 2D: NOTIFICATIONS
// =====================================================
export default function NotificationsCard() {
  // State notifikasi (id -> aktif / tidak)
  const [notifications, setNotifications] = useState(
    Object.fromEntries(
      NOTIFICATION_SETTINGS_DUMMY_DATA.map((item) => [item.id, item.enabled]),
    ),
  );

  const toggleNotification = (id) => {
    setNotifications((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-6">
      <h2 className="text-lg font-semibold text-zinc-800">Notifikasi</h2>

      <p className="mt-1 text-xs text-zinc-500">
        Pengingat agar keuangan tetap terarah.
      </p>

      <div className="mt-4">
        {NOTIFICATION_SETTINGS_DUMMY_DATA.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between gap-3 border-b border-zinc-100 py-4 last:border-0 last:pb-0"
          >
            <div>
              <p className="text-sm font-medium text-zinc-800">{item.title}</p>

              <p className="mt-1 text-xs text-zinc-500">{item.description}</p>
            </div>

            <ToggleSwitch
              checked={notifications[item.id]}
              onChange={() => toggleNotification(item.id)}
              label={item.title}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
