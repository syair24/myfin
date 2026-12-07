"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

function EyeIcon({ off }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
      <circle cx="12" cy="12" r="3" />
      {off && <path d="M3 3l18 18" />}
    </svg>
  );
}

const inputClass =
  "h-11 w-full rounded-lg border bg-white px-4 text-xs text-[#16302b] outline-none transition placeholder:text-[#8a9a95] focus:border-[#1f8a6b] focus:ring-2 focus:ring-[#1f8a6b]/20";

export default function LoginForm() {
  const router = useRouter();
  const [form, setForm] = useState({
    email: "",
    password: "",
    remember: false,
  });
  const [showPw, setShowPw] = useState(false);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState("");

  function validate() {
    const e = {};
    if (!form.email.trim()) e.email = "Email wajib diisi.";
    else if (!/^\S+@\S+\.\S+$/.test(form.email))
      e.email = "Format email belum benar.";
    if (!form.password) e.password = "Kata sandi wajib diisi.";
    return e;
  }

  async function onSubmit(ev) {
    ev.preventDefault();
    setServerError("");
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length > 0) return;

    setLoading(true);
    try {
      // TODO: ganti dengan endpoint / server action kamu
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: form.email.trim(),
          password: form.password,
          remember: form.remember,
        }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => null);
        throw new Error(data?.message ?? "Email atau kata sandi salah.");
      }
      router.push("/ringkasan");
      router.refresh();
    } catch (err) {
      setServerError(
        err instanceof Error ? err.message : "Email atau kata sandi salah.",
      );
    } finally {
      setLoading(false);
    }
  }

  const border = (k) => (errors[k] ? "border-red-400" : "border-[#dfe7e4]");

  return (
    <form onSubmit={onSubmit} noValidate className="mt-8 space-y-5">
      <div>
        <label htmlFor="email" className="mb-2 block text-[11px] font-medium">
          Email
        </label>
        <input
          id="email"
          type="email"
          autoComplete="email"
          placeholder="nama@email.com"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          aria-invalid={!!errors.email}
          className={`${inputClass} ${border("email")}`}
        />
        {errors.email && (
          <p className="mt-1.5 text-[11px] text-red-500">{errors.email}</p>
        )}
      </div>

      <div>
        <label
          htmlFor="password"
          className="mb-2 block text-[11px] font-medium"
        >
          Kata sandi
        </label>
        <div className="relative">
          <input
            id="password"
            type={showPw ? "text" : "password"}
            autoComplete="current-password"
            placeholder="Masukkan kata sandi"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            aria-invalid={!!errors.password}
            className={`${inputClass} ${border("password")} pr-11`}
          />
          <button
            type="button"
            onClick={() => setShowPw((v) => !v)}
            aria-label={
              showPw ? "Sembunyikan kata sandi" : "Tampilkan kata sandi"
            }
            className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6b7f78] hover:text-[#16302b]"
          >
            <EyeIcon off={showPw} />
          </button>
        </div>
        {errors.password && (
          <p className="mt-1.5 text-[11px] text-red-500">{errors.password}</p>
        )}
      </div>

      <div className="flex items-center justify-between">
        <label className="flex items-center gap-2.5 text-[11px] text-[#6b7f78]">
          <input
            type="checkbox"
            checked={form.remember}
            onChange={(e) => setForm({ ...form, remember: e.target.checked })}
            className="h-3.5 w-3.5 rounded border-[#cfd9d5] accent-[#1f8a6b]"
          />
          Ingat saya
        </label>
        <Link
          href="/lupa-sandi"
          className="text-[11px] font-semibold text-[#1f8a6b] hover:underline"
        >
          Lupa kata sandi?
        </Link>
      </div>

      {serverError && (
        <p
          role="alert"
          className="rounded-lg bg-red-50 px-3 py-2 text-[11px] text-red-600"
        >
          {serverError}
        </p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="h-11 w-full rounded-lg bg-[#1f8a6b] text-xs font-semibold text-white transition hover:bg-[#197459] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1f8a6b] disabled:cursor-not-allowed disabled:opacity-70"
      >
        {loading ? "Memproses..." : "Masuk"}
      </button>
    </form>
  );
}
