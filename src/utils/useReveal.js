"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Returns a ref and a boolean `visible`.
 * When the element enters the viewport, `visible` becomes true.
 * @param {{ threshold?: number, rootMargin?: string }} options
 */
export function useReveal({ threshold = 0.15, rootMargin = "0px" } = {}) {
  const ref     = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold, rootMargin }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold, rootMargin]);

  return { ref, visible };
}
