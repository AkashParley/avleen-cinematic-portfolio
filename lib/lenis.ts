import Lenis from "@studio-freight/lenis";

let lenisInstance: Lenis | null = null;
let rafId: number | null = null;

export function initLenis() {
  if (typeof window === "undefined") return;
  if (lenisInstance) return lenisInstance;

  const lenis = new Lenis({
    duration: 1.2,
    smoothWheel: true,
    easing: (t: number) =>
      Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  });

  function raf(time: number) {
    lenis.raf(time);
    rafId = requestAnimationFrame(raf);
  }

  rafId = requestAnimationFrame(raf);

  lenisInstance = lenis;
  return lenis;
}

export function destroyLenis() {
  if (lenisInstance) {
    lenisInstance.destroy();
    lenisInstance = null;
  }

  if (rafId !== null) {
    cancelAnimationFrame(rafId);
    rafId = null;
  }
}
