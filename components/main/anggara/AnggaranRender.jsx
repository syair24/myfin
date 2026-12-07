import BudgetOverview from "./BudgetOverview";
import BudgetBreakdown from "./BudgetBreakdown";

// =====================================================
// ANGGARAN RENDER
// Menggabungkan semua section halaman Anggaran
// =====================================================
export default function AnggaranRender() {
  return (
    <div className="min-h-screen bg-background p-4 md:p-6">
      <BudgetOverview />
      <BudgetBreakdown />
    </div>
  );
}
