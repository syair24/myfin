"use client";

import { useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import useNestedLenis from "@/components/useNestedLenis";

import {
  LayoutDashboard,
  ArrowLeftRight,
  Wallet,
  PiggyBank,
  ChartNoAxesCombined,
  Settings,
  X,
} from "lucide-react";

const menuItems = [
  { title: "Ringkasan", href: "/ringkasan", icon: LayoutDashboard },
  { title: "Transaksi", href: "/transaksi", icon: ArrowLeftRight },
  { title: "Anggaran", href: "/anggaran", icon: Wallet },
  { title: "Tabungan", href: "/tabungan", icon: PiggyBank },
  { title: "Laporan", href: "/laporan", icon: ChartNoAxesCombined },
  { title: "Pengaturan", href: "/pengaturan", icon: Settings },
];

export default function Sidebar({ isOpen, mounted, onMenuClick }) {
  const pathname = usePathname();

  const scrollRef = useRef(null);
  const contentRef = useRef(null);

  useNestedLenis(scrollRef, contentRef);

  const position = mounted
    ? isOpen
      ? "translate-x-0"
      : "-translate-x-64"
    : "-translate-x-64 lg:translate-x-0";

  return (
    <aside
      ref={scrollRef}
      data-lenis-nested
      className={`
        fixed top-0 left-0 z-50
        flex h-dvh w-64 flex-col
        overflow-y-auto overflow-x-hidden
        overscroll-contain
        border-r border-zinc-300
        bg-background p-4
        ${position}
        ${mounted ? "transition-transform duration-300" : ""}
      `}
    >
      <div ref={contentRef} className="min-h-full">
        {/* Logo */}
        <div className="mb-8 flex items-center gap-3 px-2 py-3">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-primary">
              MyFin
            </h1>
            <p className="text-xs text-zinc-600">Personal Finance</p>
          </div>

          <button
            className="ml-auto flex cursor-pointer font-bold text-primary lg:hidden"
            onClick={onMenuClick}
          >
            <X size={24} strokeWidth={2} />
          </button>
        </div>

        {/* Menu Label */}
        <div className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-zinc-600">
          <span>Menu</span>
        </div>

        {/* Navigation */}
        <nav className="flex flex-col gap-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;

            return (
              <div key={item.href}>
                {/* PEMISAH SEBELUM PENGATURAN */}
                {item.href === "/pengaturan" && (
                  <div className="mt-7  mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-zinc-600">
                    <span>Lainya</span>
                  </div>
                )}

                {/* MENU ITEM */}
                <Link
                  href={item.href}
                  className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-background-secondary text-primary"
                      : "text-zinc-600 hover:text-primary"
                  }`}
                >
                  <Icon size={19} />
                  <span>{item.title}</span>

                  {isActive && (
                    <div className="ml-auto h-2 w-2 rounded-full bg-primary" />
                  )}
                </Link>
              </div>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}
