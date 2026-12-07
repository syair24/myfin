import { Suspense } from "react";
import { redirect } from "next/navigation";
import Register from "@/components/auth/register/Register";
import { getCurrentUser } from "@/lib/session";

// Bagian yang membaca cookie dipisah supaya bisa dibungkus Suspense
async function Guard() {
  // Sudah login -> langsung ke ringkasan
  if (await getCurrentUser()) redirect("/ringkasan");
  return <Register />;
}

export default function Page() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white" />}>
      <Guard />
    </Suspense>
  );
}
