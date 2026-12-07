import SavingsOverview from './SavingsOverview';
import SavingsGoals from './SavingsGoals';

// =====================================================
// TABUNGAN RENDER
// Menggabungkan semua section halaman Tabungan
// =====================================================
export default function TabunganRender() {
  return (
    <div className="min-h-screen bg-background p-4 md:p-6">
      <SavingsOverview />
      <SavingsGoals />
    </div>
  );
}
