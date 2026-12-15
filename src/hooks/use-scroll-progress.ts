"use client";

import { useEffect, useState, type RefObject } from "react";

/**
 * Tracks normalized scroll progress (0..1) of an element as it moves
 * through the viewport reading zone using rAF-throttled passive listeners.
 */
export function useScrollProgress(ref: RefObject<HTMLElement | null>): number {
  const [progress, setProgress] = useState(() => {
    if (typeof window === "undefined") return 0;
    return window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ? 1 : 0;
  });

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof window === "undefined") return;

    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let frameId = 0;

    const update = () => {
      frameId = 0;
      const rect = node.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      // 0 when element top enters at 88% of viewport, 1 when top reaches 22% of viewport
      const start = vh * 0.88;
      const end = vh * 0.22;
      const raw = (start - rect.top) / Math.max(start - end, 1);
      const clamped = Math.max(0, Math.min(1, raw));
      setProgress(clamped);
    };

    const onScrollOrResize = () => {
      if (!frameId) {
        frameId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });

    return () => {
      if (frameId) window.cancelAnimationFrame(frameId);
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
    };
  }, [ref]);

  return progress;
}
