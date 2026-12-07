"use client";

import { useEffect, useRef } from "react";
import Lenis from "lenis";

export default function useNestedLenis(
  wrapperRef,
  contentRef,
  isLocked = false,
) {
  const lenisRef = useRef(null);

  // Buat instance Lenis untuk area Main
  useEffect(() => {
    const wrapper = wrapperRef.current;
    const content = contentRef.current;

    if (!wrapper || !content) return;

    const lenis = new Lenis({
      wrapper,
      content,
      autoRaf: true,
      lerp: 0.1, // Lebih lambat dan halus (default sebelumnya 0.1)
      smoothWheel: true,
      wheelMultiplier: 0.8, // Jarak scroll lebih pendek
      syncTouch: false,
      touchMultiplier: 1,
      infinite: false,
      respectReducedMotion: false,
    });

    lenisRef.current = lenis;

    return () => {
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [wrapperRef, contentRef]);

  // Hentikan / jalankan lagi scroll Lenis saat area Main dikunci
  useEffect(() => {
    const lenis = lenisRef.current;

    if (!lenis) return;

    if (isLocked) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [isLocked]);
}
