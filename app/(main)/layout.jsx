import { Suspense } from "react";
import { connection } from "next/server";
import NavigasiLayout from "@/components/main/navigasi/NavigasiLayout";
import { requireUser } from "@/lib/session";

// Cek login satu kali untuk semua halaman di dalam (main)
async function AuthGate({ children }) {
  await connection();
  await requireUser();

  return children;
}

export default function MainLayout({ children }) {
  return (
    <NavigasiLayout>
      <Suspense fallback={<div className="min-h-screen bg-background" />}>
        <AuthGate>{children}</AuthGate>
      </Suspense>
    </NavigasiLayout>
  );
}
