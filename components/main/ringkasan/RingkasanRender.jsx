import DashboardOverview from "./DashboardOverview";
import CashflowBudgetSection from "./CashflowBudgetSection";
import TransactionsSavingsSection from "./TransactionsSavingsSection";

// =====================================================
// RINGKASAN RENDER
// Menggabungkan semua section halaman Ringkasan
// =====================================================
export default function RingkasanRender() {
  return (
    <div className="min-h-screen bg-background p-4 md:p-6">
      <DashboardOverview />
      <CashflowBudgetSection />
      <TransactionsSavingsSection />
    </div>
  );
}
