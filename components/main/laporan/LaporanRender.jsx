import ReportOverview from './ReportOverview';
import ReportCharts from './ReportCharts';
import ReportSummary from './ReportSummary';

// =====================================================
// LAPORAN RENDER
// Menggabungkan semua section halaman Laporan
// =====================================================
export default function LaporanRender() {
  return (
    <div className="min-h-screen bg-background p-4 md:p-6">
      <ReportOverview />
      <ReportCharts />
      <ReportSummary />
    </div>
  );
}
