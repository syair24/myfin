"use client";

import { ReactLenis } from "lenis/react";

export default function SmoothScroll({ children }) {
  return (
    <ReactLenis
      root
      options={{
        autoRaf: true,
        lerp: 0.1, // Lebih lambat dan halus (default sebelumnya 0.1)
        smoothWheel: true,
        wheelMultiplier: 0.8, // Jarak scroll lebih pendek
        syncTouch: false,
        touchMultiplier: 1,
        infinite: false,
        respectReducedMotion: false,

        // Root Lenis tidak mengambil alih nested scroll
        prevent: (node) => Boolean(node?.closest?.("[data-lenis-nested]")),
      }}
    >
      {children}
    </ReactLenis>
  );
}
