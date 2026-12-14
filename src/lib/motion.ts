export const MOTION_EASING = "cubic-bezier(0.22, 1, 0.36, 1)";

export function staggerDelay(index: number, stepMs = 80, maxMs = 400): number {
  return Math.min(index * stepMs, maxMs);
}
