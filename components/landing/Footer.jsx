import Link from "next/link";

// =====================================================
// DUMMY DATA: KOLOM LINK FOOTER
// =====================================================
const FOOTER_LINKS = [
  {
    title: "Jelajahi",
    links: [
      { label: "Manfaat", href: "#manfaat" },
      { label: "Fitur", href: "#fitur" },
      { label: "Cara pakai", href: "#cara-pakai" },
    ],
  },
  {
    title: "myfin",
    links: [
      { label: "Tentang myfin", href: "#tentang" },
      { label: "Pertanyaan umum", href: "#faq" },
    ],
  },
  {
    title: "Akun",
    links: [
      { label: "Masuk", href: "/login" },
      { label: "Daftar sekarang", href: "/register" },
    ],
  },
];

// =====================================================
// FOOTER
// =====================================================
export default function Footer() {
  return (
    <footer className="bg-white">
      <div className="mx-auto max-w-6xl px-6 py-12 lg:px-10">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
          {/* Brand */}
          <div>
            <p className="text-3xl font-bold tracking-tight text-[#1f8a6b]">
              myfin
            </p>
            <p className="mt-3 text-xs leading-relaxed text-[#6b7f78]">
              Kenali arus uangmu.
              <br />
              Wujudkan rencana besarmu.
            </p>
          </div>

          {/* Kolom link */}
          {FOOTER_LINKS.map((col) => (
            <div key={col.title}>
              <p className="text-xs font-semibold text-[#16302b]">{col.title}</p>
              <ul className="mt-4 space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    {link.href.startsWith("#") ? (
                      <a
                        href={link.href}
                        className="text-xs text-[#6b7f78] hover:text-[#16302b]"
                      >
                        {link.label}
                      </a>
                    ) : (
                      <Link
                        href={link.href}
                        className="text-xs text-[#6b7f78] hover:text-[#16302b]"
                      >
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Baris bawah */}
        <div className="mt-10 flex flex-col gap-2 border-t border-[#eef3f1] pt-6 text-[11px] text-[#6b7f78] md:flex-row md:items-center md:justify-between">
          <span>© 2026 myfin. Semua langkah kecilmu berarti.</span>
          <span className="text-[10px] uppercase tracking-wide">
            Personal finance, personal progress.
          </span>
        </div>
      </div>
    </footer>
  );
}
