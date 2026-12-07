import TransactionOverview from "./TransactionOverview";
import TransactionList from "./TransactionList";

// =====================================================
// TRANSAKSI RENDER
// Menggabungkan semua section halaman Transaksi
// =====================================================
export default function TransaksiRender() {
  return (
    <div className="min-h-screen bg-background p-4 md:p-6">
      <TransactionOverview />
      <TransactionList />
    </div>
  );
}
