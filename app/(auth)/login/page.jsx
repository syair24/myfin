import { Suspense } from "react";
import { redirect } from "next/navigation";
import Login from "@/components/auth/login/Login";
import { getCurrentUser } from "@/lib/session";

async function Guard() {
  // Sudah login -> langsung ke ringkasan
  if (await getCurrentUser()) redirect("/ringkasan");
  return <Login />;
}

export default function Page() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white" />}>
      <Guard />
    </Suspense>
  );
}
