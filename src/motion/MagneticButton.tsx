import React, { useRef, useCallback } from 'react';
import { usePrefersReducedMotion } from './useMotionHooks';

interface MagneticButtonProps {
  children: React.ReactNode;
  strength?: number;
  maxOffset?: number;
  className?: string;
  style?: React.CSSProperties;
}

const FINE_POINTER_QUERY = '(hover: hover) and (pointer: fine)';

/**
 * Subtle magnetic cursor attraction wrapper for primary CTAs.
 * Transparent pass-through on touch devices, mobile screens, and prefers-reduced-motion.
 */
export const MagneticButton: React.FC<MagneticButtonProps> = ({
  children,
  strength = 0.2,
  maxOffset = 6,
  className = '',
  style
}) => {
  const wrapRef = useRef<HTMLDivElement>(null);
  const prefersReduced = usePrefersReducedMotion();

  const canMagnetize = () => {
    if (prefersReduced || typeof window === 'undefined') return false;
    return window.matchMedia?.(FINE_POINTER_QUERY).matches ?? false;
  };

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const el = wrapRef.current;
      if (!el || !canMagnetize()) return;

      el.classList.remove('is-returning');
      const rect = el.getBoundingClientRect();
      const centerX = rect.left + rect.width * 0.5;
      const centerY = rect.top + rect.height * 0.5;
      const dx = Math.max(-maxOffset, Math.min(maxOffset, (e.clientX - centerX) * strength));
      const dy = Math.max(-maxOffset, Math.min(maxOffset, (e.clientY - centerY) * strength));

      el.style.transform = `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0)`;
    },
    [strength, maxOffset, prefersReduced]
  );

  const handleMouseLeave = useCallback(() => {
    const el = wrapRef.current;
    if (!el) return;
    el.classList.add('is-returning');
    el.style.transform = 'translate3d(0, 0, 0)';
  }, []);

  return (
    <div
      ref={wrapRef}
      className={`magnetic-wrap ${className}`}
      style={style}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {children}
    </div>
  );
};
