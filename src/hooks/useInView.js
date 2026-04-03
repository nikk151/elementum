import { useEffect, useRef, useState } from 'react';

/**
 * Custom hook to observe when an element enters the viewport.
 * Used for triggering entrance animations on sections.
 * @param {Object} options - IntersectionObserver options
 * @returns {[React.RefObject, boolean]} - ref and visibility state
 */
export function useInView(options = {}) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(element); // Only animate once
        }
      },
      { threshold: 0.15, ...options }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return [ref, isVisible];
}
