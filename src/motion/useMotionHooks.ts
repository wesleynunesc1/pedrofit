import { useEffect, useState, useCallback, RefObject } from 'react';

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';
const FINE_POINTER_QUERY = '(hover: hover) and (pointer: fine)';

/**
 * Initializes progressive enhancement class on <html> synchronously before React renders.
 * If JS fails or user prefers reduced motion, reveals stay immediately visible.
 */
export function initMotionSystem(): void {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;
  const prefersReduced = window.matchMedia?.(REDUCED_MOTION_QUERY).matches;
  if (!prefersReduced) {
    document.documentElement.classList.add('motion-ready');
  } else {
    document.documentElement.classList.remove('motion-ready');
  }
}

/**
 * Reactive hook tracking prefers-reduced-motion media query.
 */
export function usePrefersReducedMotion(): boolean {
  const [prefersReduced, setPrefersReduced] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia(REDUCED_MOTION_QUERY).matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia(REDUCED_MOTION_QUERY);
    const handler = (event: MediaQueryListEvent) => {
      setPrefersReduced(event.matches);
      if (event.matches) {
        document.documentElement.classList.remove('motion-ready');
      } else {
        document.documentElement.classList.add('motion-ready');
      }
    };
    setPrefersReduced(mq.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  return prefersReduced;
}

/**
 * Updates a scroll progress bar directly via transform: scaleX(...) with zero React re-renders.
 */
export function useScrollProgress(barRef: RefObject<HTMLElement | null>): void {
  const prefersReduced = usePrefersReducedMotion();

  useEffect(() => {
    const el = barRef.current;
    if (!el || prefersReduced) {
      if (el) el.style.transform = 'scaleX(0)';
      return;
    }

    let rafId: number | null = null;

    const update = () => {
      rafId = null;
      const doc = document.documentElement;
      const maxScroll = Math.max(doc.scrollHeight - window.innerHeight, 1);
      const progress = Math.min(Math.max(window.scrollY / maxScroll, 0), 1);
      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${progress.toFixed(4)})`;
      }
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [barRef, prefersReduced]);
}

/**
 * Subtle scroll-linked vertical parallax (desktop >= 993px only, disabled for reduced motion).
 */
export function useParallax(
  ref: RefObject<HTMLElement | null>,
  factor = 0.12,
  maxPx = 42
): void {
  const prefersReduced = usePrefersReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (prefersReduced) {
      el.style.transform = '';
      return;
    }

    let rafId: number | null = null;

    const update = () => {
      rafId = null;
      const node = ref.current;
      if (!node) return;
      if (window.innerWidth < 993) {
        node.style.transform = '';
        return;
      }
      const rect = node.getBoundingClientRect();
      const viewportCenter = window.innerHeight * 0.5;
      const elementCenter = rect.top + rect.height * 0.5;
      const delta = (viewportCenter - elementCenter) * factor;
      const clamped = Math.max(-maxPx, Math.min(maxPx, delta));
      node.style.transform = `translate3d(0, ${clamped.toFixed(2)}px, 0)`;
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      if (ref.current) ref.current.style.transform = '';
    };
  }, [ref, factor, maxPx, prefersReduced]);
}

/**
 * Tracks the currently visible section ID for active navigation indicator styling.
 */
export function useActiveSection(sectionIds: string[]): string {
  const [activeId, setActiveId] = useState<string>(sectionIds[0] || 'topo');

  useEffect(() => {
    if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const elements = sectionIds
      .map(id => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const ratios = new Map<string, number>();

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          ratios.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
        });

        let bestId = '';
        let bestRatio = 0;
        ratios.forEach((ratio, id) => {
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        });

        if (window.scrollY < 160) {
          setActiveId(sectionIds[0]);
        } else if (bestId) {
          setActiveId(bestId);
        }
      },
      {
        threshold: [0.1, 0.25, 0.5, 0.75],
        rootMargin: '-12% 0px -35% 0px'
      }
    );

    elements.forEach(el => observer.observe(el));

    const onScrollTop = () => {
      if (window.scrollY < 160) {
        setActiveId(sectionIds[0]);
      }
    };
    window.addEventListener('scroll', onScrollTop, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScrollTop);
    };
  }, [sectionIds]);

  return activeId;
}

/**
 * Smooth ease-out-expo numeric count-up triggered when active becomes true.
 * Immediately returns target if reduced motion is enabled.
 */
export function useCountUp(target: number, active: boolean, durationMs = 1100): number {
  const prefersReduced = usePrefersReducedMotion();
  const [value, setValue] = useState<number>(() => (prefersReduced ? target : 0));

  useEffect(() => {
    if (prefersReduced) {
      setValue(target);
      return;
    }
    if (!active) return;

    let rafId = 0;
    const startTime = performance.now();

    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / durationMs, 1);
      // easeOutExpo
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setValue(Math.round(target * eased));
      if (progress < 1) {
        rafId = window.requestAnimationFrame(step);
      }
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [target, active, durationMs, prefersReduced]);

  return value;
}

/**
 * Returns an onMouseMove handler that feeds --mx / --my CSS variables for subtle
 * desktop pointer spotlight overlays on premium cards (no-op on touch / reduced motion).
 */
export function useCardSpotlight(): React.MouseEventHandler<HTMLElement> {
  const prefersReduced = usePrefersReducedMotion();

  return useCallback(
    (e: React.MouseEvent<HTMLElement>) => {
      if (prefersReduced) return;
      if (typeof window === 'undefined' || !window.matchMedia?.(FINE_POINTER_QUERY).matches) {
        return;
      }
      const rect = e.currentTarget.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      e.currentTarget.style.setProperty('--mx', `${x.toFixed(1)}px`);
      e.currentTarget.style.setProperty('--my', `${y.toFixed(1)}px`);
    },
    [prefersReduced]
  );
}
