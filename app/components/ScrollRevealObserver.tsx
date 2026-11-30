"use client";

import { useEffect } from "react";

const REVEAL_SELECTOR =
  ".reveal, .reveal-fade, .reveal-left, .reveal-right, .reveal-scale";

/**
 * Lightweight IntersectionObserver that reveals elements with `.reveal*`
 * classes as they enter the viewport. Mounted inside `app/template.tsx` so it
 * automatically re-initializes on every client-side route transition.
 */
export default function ScrollRevealObserver() {
  useEffect(() => {
    document.documentElement.classList.add("js");

    const elements = Array.from(
      document.querySelectorAll<HTMLElement>(REVEAL_SELECTOR)
    );

    if (elements.length === 0) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      for (const el of elements) {
        el.classList.add("reveal-visible");
      }
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("reveal-visible");
            observer.unobserve(entry.target);
          }
        }
      },
      {
        threshold: 0.08,
        rootMargin: "0px 0px -36px 0px",
      }
    );

    for (const el of elements) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  return null;
}
