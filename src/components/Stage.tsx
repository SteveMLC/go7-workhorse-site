"use client";

import { useEffect, useRef, type ReactNode } from "react";

function easeOutCubic(t: number): number {
  return 1 - (1 - t) ** 3;
}

/**
 * Wraps the drawn desk. When it scrolls into view the rings fill and their
 * numbers count up from 0, once, like the desk's own. Readers who ask for less
 * motion get the finished picture. Nothing here takes input or changes copy.
 */
export function Stage({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const frames: number[] = [];

    const countUp = () => {
      node.querySelectorAll<HTMLElement>("[data-v]").forEach((label, index) => {
        const target = Number(label.dataset.v ?? "0");
        const start = performance.now() + 200 + index * 110;
        const tick = (now: number) => {
          const t = Math.min(1, Math.max(0, (now - start) / 1100));
          label.textContent = `${Math.round(target * easeOutCubic(t))}%`;
          if (t < 1) frames.push(window.requestAnimationFrame(tick));
        };
        frames.push(window.requestAnimationFrame(tick));
      });
    };

    const reveal = () => {
      node.classList.add("in");
      if (!still) countUp();
    };

    if (!("IntersectionObserver" in window)) {
      reveal();
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        reveal();
      },
      { rootMargin: "0px 0px -18% 0px", threshold: 0.12 },
    );
    observer.observe(node);

    return () => {
      observer.disconnect();
      frames.forEach((frame) => window.cancelAnimationFrame(frame));
    };
  }, []);

  return (
    <div className="stage" ref={ref}>
      {children}
    </div>
  );
}
