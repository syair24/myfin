const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function normalizeEmail(v) {
  if (typeof v !== "string") return "";
  const e = v.trim().toLowerCase();
  return e.length <= 254 && EMAIL_RE.test(e) ? e : "";
}

export function normalizeName(v) {
  if (typeof v !== "string") return "";
  const n = v.trim().replace(/\s+/g, " ");
  return n.length >= 1 && n.length <= 100 ? n : "";
}

export function validatePassword(p) {
  if (typeof p !== "string") return "Kata sandi tidak valid.";
  if (p.length < 8) return "Kata sandi minimal 8 karakter.";
  if (Buffer.byteLength(p, "utf8") > 72)
    return "Kata sandi terlalu panjang (maksimal 72 byte).";
  return null;
}
