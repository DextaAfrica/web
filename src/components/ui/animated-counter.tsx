"use client";

import { useEffect, useRef, useState } from "react";

export interface AnimatedCounterProps {
  value: string;
  durationMs?: number | undefined;
  className?: string | undefined;
}

function parseMetricValue(value: string): { target: number; suffix: string } | null {
  const match = value.match(/^(\d+)(.*)$/);
  if (!match) return null;
  return {
    target: Number.parseInt(match[1] ?? "0", 10),
    suffix: match[2] ?? "",
  };
}

/**
 * Smooth cubic-out metric counter triggered once when entering the viewport.
 */
export function AnimatedCounter({ value, durationMs = 1100, className }: AnimatedCounterProps) {
  const parsed = parseMetricValue(value);
  const ref = useRef<HTMLSpanElement>(null);
  const [displayValue, setDisplayValue] = useState(value);

  useEffect(() => {
    if (!parsed) return;
    const node = ref.current;
    if (!node || typeof window === "undefined") return;

    if (
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ||
      typeof IntersectionObserver === "undefined"
    ) {
      return;
    }

    let frameId = 0;
    let started = false;

    const animate = () => {
      const start = performance.now();
      const step = (now: number) => {
        const elapsed = now - start;
        const t = Math.min(1, elapsed / durationMs);
        const eased = 1 - Math.pow(1 - t, 3);
        const current = Math.round(parsed.target * eased);
        setDisplayValue(`${current}${parsed.suffix}`);
        if (t < 1) {
          frameId = window.requestAnimationFrame(step);
        }
      };
      frameId = window.requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !started) {
          started = true;
          observer.disconnect();
          animate();
        }
      },
      { threshold: 0.25 },
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, [durationMs, parsed]);

  return (
    <span ref={ref} className={className}>
      {displayValue}
    </span>
  );
}
