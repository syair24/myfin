import SettingsHeader from "./SettingsHeader";
import SettingsGeneral from "./SettingsGeneral";

// =====================================================
// PENGATURAN RENDER
// Gabungan semua section halaman Pengaturan
// =====================================================
export default function PengaturanRender() {
  return (
    <div className="min-h-screen bg-background p-4 md:p-6">
      <SettingsHeader />
      <SettingsGeneral />
    </div>
  );
}
