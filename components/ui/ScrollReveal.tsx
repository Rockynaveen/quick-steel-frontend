"use client";

import { useEffect } from "react";

/**
 * Progressively reveals below-the-fold page sections and footer as they enter the viewport.
 */
export function ScrollReveal() {
  useEffect(() => {
    const targets = Array.from(
      document.querySelectorAll<HTMLElement>("main > section:not(.hero), footer")
    );
    if (!targets.length) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      for (const el of targets) el.dataset.reveal = "visible";
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).dataset.reveal = "visible";
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -32px 0px" }
    );

    for (const el of targets) {
      const rect = el.getBoundingClientRect();
      if (rect.bottom < 0) {
        el.dataset.reveal = "visible";
      } else {
        el.dataset.reveal = "hidden";
        observer.observe(el);
      }
    }

    return () => observer.disconnect();
  }, []);

  return null;
}
