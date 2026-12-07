"use client";

import { useState, useEffect, useCallback, useRef } from "react";

import Sidebar from "./sidebar/Sidebar";
import Navbar from "./navbar/Navbar";
import useNestedLenis from "@/components/useNestedLenis";

export default function NavigasiLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // Main Scroll Container
  const mainRef = useRef(null);
  const contentRef = useRef(null);

  // Kunci scroll Main saat sidebar terbuka di mobile
  const isScrollLocked = isMobile && sidebarOpen;

  // Aktifkan Lenis untuk area Main (berhenti saat terkunci)
  useNestedLenis(mainRef, contentRef, isScrollLocked);

  // Responsive Sidebar
  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 1024;

      setIsMobile(mobile);
      setSidebarOpen(!mobile);
    };

    handleResize();

    const raf = requestAnimationFrame(() => {
      requestAnimationFrame(() => setMounted(true));
    });

    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  // Toggle Sidebar
  const toggleSidebar = useCallback(() => {
    setSidebarOpen((prev) => !prev);
  }, []);

  useEffect(() => {
    const main = mainRef.current;

    if (!isScrollLocked || !main) return;

    // Simpan posisi scroll saat dikunci
    const lockedTop = main.scrollTop;

    // Blok wheel & touch yang menuju area Main (sebelum sampai ke Lenis)
    const blockScroll = (event) => {
      if (main.contains(event.target)) {
        event.preventDefault();
        event.stopPropagation();
      }
    };

    // Cadangan: kalau Lenis tetap menggeser scroll, kembalikan posisinya
    const pinScroll = () => {
      if (main.scrollTop !== lockedTop) {
        main.scrollTop = lockedTop;
      }
    };

    window.addEventListener("wheel", blockScroll, {
      passive: false,
      capture: true,
    });
    window.addEventListener("touchmove", blockScroll, {
      passive: false,
      capture: true,
    });
    main.addEventListener("scroll", pinScroll);

    return () => {
      window.removeEventListener("wheel", blockScroll, { capture: true });
      window.removeEventListener("touchmove", blockScroll, { capture: true });
      main.removeEventListener("scroll", pinScroll);
    };
  }, [isScrollLocked]);

  // Posisi Navbar
  const navbarPos = mounted
    ? sidebarOpen
      ? "lg:left-64 left-0"
      : "left-0"
    : "left-0 lg:left-64";

  // Posisi Main
  const mainPos = mounted
    ? sidebarOpen
      ? "lg:left-64 left-0"
      : "left-0"
    : "left-0 lg:left-64";

  const transitionClass = mounted
    ? "transition-all duration-300 ease-in-out"
    : "";

  return (
    <div className="h-dvh overflow-hidden bg-background">
      {/* SIDEBAR */}
      <Sidebar
        isOpen={sidebarOpen}
        mounted={mounted}
        onMenuClick={toggleSidebar}
      />

      {/* NAVBAR */}
      <div
        className={`
          fixed top-0 right-0 z-40
          h-16
          bg-background
          ${transitionClass}
          ${navbarPos}
        `}
      >
        <Navbar onMenuClick={toggleSidebar} />
      </div>

      {/* MAIN SCROLL AREA - Dimulai di bawah Navbar */}
      <main
        ref={mainRef}
        data-lenis-nested
        data-lenis-prevent={isScrollLocked ? "" : undefined}
        className={`
          fixed top-16 right-0 bottom-0
          overscroll-contain
          ${isScrollLocked ? "touch-none overflow-hidden" : "overflow-y-auto"}
          ${transitionClass}
          ${mainPos}
        `}
      >
        <div ref={contentRef} className="min-h-full">
          {children}
        </div>
      </main>
    </div>
  );
}
