/**
 * Shared SVG geometry & motion helpers for editorial stroke drawing and
 * reduced-motion / pointer-capability detection.
 */

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return true;
  return Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);
}

export function isFinePointerDevice(): boolean {
  if (typeof window === 'undefined') return false;
  return Boolean(window.matchMedia?.('(pointer: fine)').matches);
}

export function prepareSvgStrokes(elements: Iterable<SVGGeometryElement | null | undefined>): void {
  for (const el of elements) {
    if (!el || typeof el.getTotalLength !== 'function') continue;
    const length = el.getTotalLength();
    if (!Number.isFinite(length) || length <= 0) continue;
    el.style.strokeDasharray = `${length}`;
    el.style.strokeDashoffset = `${length}`;
  }
}

export function resetSvgStrokes(elements: Iterable<SVGGeometryElement | null | undefined>): void {
  for (const el of elements) {
    if (!el) continue;
    el.style.strokeDasharray = '';
    el.style.strokeDashoffset = '0';
  }
}
