"use client";

import { ReactNode, useEffect } from "react";
import { initLenis } from "@/lib/lenis";

export default function LenisProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    // Respect reduced motion preference
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    const lenis = initLenis();

    return () => {
      // Cleanup if Lenis exposes destroy
      if (lenis && typeof (lenis as any).destroy === "function") {
        (lenis as any).destroy();
      }
    };
  }, []);

  return <>{children}</>;
}
