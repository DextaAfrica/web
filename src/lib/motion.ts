export function staggerDelay(index: number, stepMs = 80, maxMs = 400): number {
  return Math.min(index * stepMs, maxMs);
}
