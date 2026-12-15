"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

export interface AnimatedCounterProps {
  value: string;
  durationMs?: number | undefined;
  retriggerOnReenter?: boolean | undefined;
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
 * Smooth cubic-out metric counter that triggers whenever its section enters
 * the viewport without looping while visible.
 */
export function AnimatedCounter({
  value,
  durationMs = 1100,
  retriggerOnReenter = true,
  className,
}: AnimatedCounterProps) {
  const parsed = parseMetricValue(value);
  const target = parsed?.target;
  const suffix = parsed?.suffix ?? "";
  const ref = useRef<HTMLSpanElement>(null);
  const wasVisibleRef = useRef(false);
  const hasPlayedOnceRef = useRef(false);
  const [displayValue, setDisplayValue] = useState(value);
  const [isSettling, setIsSettling] = useState(false);

  useEffect(() => {
    if (target === undefined) return;
    const node = ref.current;
    if (!node || typeof window === "undefined") return;

    if (
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ||
      typeof IntersectionObserver === "undefined"
    ) {
      return;
    }

    let frameId = 0;

    const runCountUp = () => {
      if (frameId) window.cancelAnimationFrame(frameId);
      setIsSettling(false);
      const start = performance.now();

      const step = (now: number) => {
        const elapsed = now - start;
        const t = Math.min(1, elapsed / durationMs);
        const eased = 1 - Math.pow(1 - t, 3);
        const current = Math.round(target * eased);
        setDisplayValue(`${current}${suffix}`);

        if (t < 1) {
          frameId = window.requestAnimationFrame(step);
        } else {
          frameId = 0;
          setIsSettling(true);
        }
      };

      frameId = window.requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;

        if (entry.isIntersecting) {
          if (!wasVisibleRef.current && (retriggerOnReenter || !hasPlayedOnceRef.current)) {
            wasVisibleRef.current = true;
            hasPlayedOnceRef.current = true;
            runCountUp();
          }
        } else if (retriggerOnReenter) {
          wasVisibleRef.current = false;
          if (frameId) {
            window.cancelAnimationFrame(frameId);
            frameId = 0;
          }
          setIsSettling(false);
        }
      },
      { threshold: 0.35 },
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, [durationMs, retriggerOnReenter, suffix, target]);

  return (
    <span
      ref={ref}
      className={cn(
        "inline-block tabular-nums transition-transform duration-300 ease-out",
        isSettling ? "scale-100" : "scale-[0.98]",
        className,
      )}
    >
      {displayValue}
    </span>
  );
}
