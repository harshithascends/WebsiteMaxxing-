import { useEffect, useRef, useState } from 'react';

/**
 * Reliable IntersectionObserver reveal hook.
 * Guarantees elements never remain stuck at low opacity during fast or upward scroll.
 */
export function useReveal<T extends HTMLElement = HTMLDivElement>(threshold = 0.05) {
  const ref = useRef<T | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Respect reduced motion immediately
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(true);
      return;
    }

    // If already in or above the viewport on mount, reveal immediately
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.96) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
            setVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      {
        threshold,
        rootMargin: '0px 0px 40px 0px',
      }
    );

    observer.observe(el);

    // Fail-safe on fast scrolling past element
    const onScrollCheck = () => {
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight * 1.05) {
        setVisible(true);
        observer.disconnect();
        window.removeEventListener('scroll', onScrollCheck);
      }
    };

    window.addEventListener('scroll', onScrollCheck, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScrollCheck);
    };
  }, [threshold]);

  return { ref, visible };
}
