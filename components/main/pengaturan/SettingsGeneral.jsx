import ProfileCard from "./ProfileCard";
import PreferencesCard from "./PreferencesCard";
import SecurityCard from "./SecurityCard";
import NotificationsCard from "./NotificationsCard";
import DataPrivacyCard from "./DataPrivacyCard";
import SessionCard from "./SessionCard";

// =====================================================
// SECTION 2: SETTINGS GENERAL
// Profil, preferensi, keamanan, notifikasi, data, dan sesi
// =====================================================
export default function SettingsGeneral() {
  return (
    <section className="mt-6 grid grid-cols-1 gap-5 xl:grid-cols-[2fr_1fr]">
      {/* LEFT COLUMN */}
      <div className="space-y-5">
        <ProfileCard />
        <PreferencesCard />
        <SecurityCard />
      </div>

      {/* RIGHT COLUMN */}
      <div className="space-y-5">
        <NotificationsCard />
        <DataPrivacyCard />
        <SessionCard />
      </div>
    </section>
  );
}
