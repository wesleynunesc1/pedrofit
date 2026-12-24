import React, { useEffect, useRef, useState } from 'react';
import { usePrefersReducedMotion } from '../motion/useMotionHooks';

export type RevealVariant =
  | 'up'
  | 'fade'
  | 'scale'
  | 'left'
  | 'right'
  | 'text'
  | 'clip-up'
  | 'clip-right'
  | 'line'
  | 'pop';

interface RevealOnScrollProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  threshold?: number;
  variant?: RevealVariant;
  style?: React.CSSProperties;
}

export const RevealOnScroll: React.FC<RevealOnScrollProps> = ({
  children,
  delay = 0,
  className = '',
  threshold = 0.12,
  variant = 'up',
  style
}) => {
  const prefersReduced = usePrefersReducedMotion();
  const [isVisible, setIsVisible] = useState<boolean>(
    () => typeof IntersectionObserver === 'undefined' || prefersReduced
  );
  const [isSettled, setIsSettled] = useState<boolean>(false);
  const domRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      setIsSettled(true);
      return;
    }

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            if (domRef.current) {
              observer.unobserve(domRef.current);
            }
          }
        });
      },
      { threshold, rootMargin: '0px 0px -36px 0px' }
    );

    const current = domRef.current;
    if (current) {
      observer.observe(current);
    }

    return () => {
      if (current) observer.unobserve(current);
    };
  }, [threshold, prefersReduced]);

  useEffect(() => {
    if (!isVisible || isSettled) return;
    const timer = window.setTimeout(() => setIsSettled(true), delay + 1000);
    return () => window.clearTimeout(timer);
  }, [isVisible, isSettled, delay]);

  return (
    <div
      ref={domRef}
      className={`reveal-init reveal-${variant} ${isVisible ? 'reveal-visible' : ''} ${isSettled ? 'reveal-settled' : ''} ${className}`}
      style={{
        transitionDelay: isVisible && !isSettled ? `${delay}ms` : '0ms',
        ...style
      }}
    >
      {children}
    </div>
  );
};
