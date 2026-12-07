"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useLenis } from "lenis/react";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { id: "beranda", label: "Beranda" },
  { id: "manfaat", label: "Manfaat" },
  { id: "fitur", label: "Fitur" },
  { id: "cara-pakai", label: "Cara pakai" },
  { id: "tentang", label: "Tentang" },
];

export default function Navbar() {
  const lenis = useLenis();

  const [active, setActive] = useState("beranda");
  const [open, setOpen] = useState(false);

  // =========================================
  // ACTIVE SECTION OBSERVER
  // =========================================
  useEffect(() => {
    const sections = NAV_LINKS.map((link) =>
      document.getElementById(link.id),
    ).filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-40% 0px -55% 0px",
      },
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  // =========================================
  // LENIS NAVIGATION
  // =========================================
  const handleNavClick = (e, id) => {
    e.preventDefault();

    const target = document.getElementById(id);

    if (!target || !lenis) return;

    lenis.scrollTo(target, {
      offset: -80,
      duration: 1.2,
      immediate: false,
    });

    window.history.pushState(null, "", `#${id}`);

    setOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#e6eeea] bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-17 max-w-7xl items-center justify-between px-6 lg:px-10">
        {/* LOGO */}
        <a
          href="#beranda"
          onClick={(e) => handleNavClick(e, "beranda")}
          className="leading-none"
        >
          <p className="text-2xl font-bold tracking-tight text-[#1f8a6b]">
            myfin
          </p>

          <p className="mt-1 text-[8px] font-medium uppercase tracking-[0.18em] text-[#4b6a61]">
            Personal finance
          </p>
        </a>

        {/* DESKTOP MENU */}
        <nav className="hidden items-center gap-9 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => handleNavClick(e, link.id)}
              className={`text-sm transition-colors duration-200 ${
                active === link.id
                  ? "font-medium text-[#1f8a6b]"
                  : "text-[#6b7f78] hover:text-[#16302b]"
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* DESKTOP ACCOUNT */}
        <div className="hidden items-center gap-6 md:flex">
          <Link
            href="/login"
            className="text-sm font-semibold text-[#1f8a6b] hover:underline"
          >
            Masuk
          </Link>

          <Link
            href="/register"
            className="rounded-lg bg-[#1f8a6b] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#197459]"
          >
            Daftar sekarang
          </Link>
        </div>

        {/* MOBILE BUTTON */}
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? "Tutup menu" : "Buka menu"}
          aria-expanded={open}
          className="text-[#16302b] md:hidden"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* MOBILE MENU */}
      {open && (
        <div className="border-t border-[#e6eeea] bg-white px-6 pb-6 pt-3 md:hidden">
          <nav className="flex flex-col">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => handleNavClick(e, link.id)}
                className={`border-b border-[#f0f4f2] py-3 text-sm transition-colors ${
                  active === link.id
                    ? "font-medium text-[#1f8a6b]"
                    : "text-[#6b7f78]"
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="mt-4 grid grid-cols-2 gap-3">
            <Link
              href="/login"
              onClick={() => setOpen(false)}
              className="rounded-lg border border-[#dfe7e4] py-3 text-center text-sm font-semibold text-[#1f8a6b]"
            >
              Masuk
            </Link>

            <Link
              href="/register"
              onClick={() => setOpen(false)}
              className="rounded-lg bg-[#1f8a6b] py-3 text-center text-sm font-semibold text-white"
            >
              Daftar sekarang
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
