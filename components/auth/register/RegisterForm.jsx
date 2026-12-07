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

export default function RegisterForm() {
  const router = useRouter();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirm: "",
    terms: false,
  });
  const [showPw, setShowPw] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState("");

  function validate() {
    const e = {};
    if (!form.name.trim()) e.name = "Nama lengkap wajib diisi.";
    if (!form.email.trim()) e.email = "Email wajib diisi.";
    else if (!/^\S+@\S+\.\S+$/.test(form.email))
      e.email = "Format email belum benar.";
    if (form.password.length < 8) e.password = "Kata sandi minimal 8 karakter.";
    if (form.confirm !== form.password)
      e.confirm = "Konfirmasi kata sandi tidak cocok.";
    if (!form.terms) e.terms = "Kamu perlu menyetujui syarat dan kebijakan.";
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
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          password: form.password,
        }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => null);
        throw new Error(data?.message ?? "Gagal membuat akun. Coba lagi.");
      }
      router.push("/login");
    } catch (err) {
      setServerError(
        err instanceof Error ? err.message : "Gagal membuat akun. Coba lagi.",
      );
    } finally {
      setLoading(false);
    }
  }

  const border = (k) => (errors[k] ? "border-red-400" : "border-[#dfe7e4]");

  return (
    <form onSubmit={onSubmit} noValidate className="mt-8 space-y-5">
      <div>
        <label htmlFor="name" className="mb-2 block text-[11px] font-medium">
          Nama lengkap
        </label>
        <input
          id="name"
          type="text"
          autoComplete="name"
          placeholder="Masukkan nama lengkap"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          aria-invalid={!!errors.name}
          className={`${inputClass} ${border("name")}`}
        />
        {errors.name && (
          <p className="mt-1.5 text-[11px] text-red-500">{errors.name}</p>
        )}
      </div>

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
            autoComplete="new-password"
            placeholder="Buat kata sandi"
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
        {errors.password ? (
          <p className="mt-1.5 text-[11px] text-red-500">{errors.password}</p>
        ) : (
          <p className="mt-1.5 text-[10px] text-[#6b7f78]">
            Gunakan minimal 8 karakter.
          </p>
        )}
      </div>

      <div>
        <label htmlFor="confirm" className="mb-2 block text-[11px] font-medium">
          Konfirmasi kata sandi
        </label>
        <div className="relative">
          <input
            id="confirm"
            type={showConfirm ? "text" : "password"}
            autoComplete="new-password"
            placeholder="Ulangi kata sandi"
            value={form.confirm}
            onChange={(e) => setForm({ ...form, confirm: e.target.value })}
            aria-invalid={!!errors.confirm}
            className={`${inputClass} ${border("confirm")} pr-11`}
          />
          <button
            type="button"
            onClick={() => setShowConfirm((v) => !v)}
            aria-label={
              showConfirm ? "Sembunyikan kata sandi" : "Tampilkan kata sandi"
            }
            className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6b7f78] hover:text-[#16302b]"
          >
            <EyeIcon off={showConfirm} />
          </button>
        </div>
        {errors.confirm && (
          <p className="mt-1.5 text-[11px] text-red-500">{errors.confirm}</p>
        )}
      </div>

      <div>
        <label className="flex items-start gap-2.5 text-[11px] text-[#6b7f78]">
          <input
            type="checkbox"
            checked={form.terms}
            onChange={(e) => setForm({ ...form, terms: e.target.checked })}
            className="mt-0.5 h-3.5 w-3.5 shrink-0 rounded border-[#cfd9d5] accent-[#1f8a6b]"
          />
          <span>
            Saya menyetujui{" "}
            <Link href="/syarat" className="text-[#1f8a6b] hover:underline">
              Syarat &amp; Ketentuan
            </Link>{" "}
            serta{" "}
            <Link href="/privasi" className="text-[#1f8a6b] hover:underline">
              Kebijakan Privasi
            </Link>{" "}
            myfin.
          </span>
        </label>
        {errors.terms && (
          <p className="mt-1.5 text-[11px] text-red-500">{errors.terms}</p>
        )}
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
        {loading ? "Membuat akun..." : "Buat akun"}
      </button>
    </form>
  );
}
