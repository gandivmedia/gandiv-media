"use client";

import { useEffect } from "react";

export function ScrollAnimator() {
  useEffect(() => {
    if (typeof window === "undefined") return;

    const prefersNoMotion = window.matchMedia(
      "(prefers-reduced-motion: no-preference)"
    ).matches;
    const supportsScrollTimeline =
      typeof CSS !== "undefined" &&
      CSS.supports("(animation-timeline: view()) and (animation-range: entry)");

    if (!prefersNoMotion || supportsScrollTimeline) return;

    const elements = Array.from(
      document.querySelectorAll<HTMLElement>('[data-reveal="scroll"]')
    );
    if (!elements.length) return;

    const viewportHeight = window.innerHeight;
    elements.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top > viewportHeight * 0.92) {
        el.classList.add("reveal-pending");
      }
    });

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.remove("reveal-pending");
            entry.target.classList.add("reveal-visible");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -32px 0px" }
    );

    elements.forEach((el) => {
      if (el.classList.contains("reveal-pending")) {
        observer.observe(el);
      }
    });

    return () => observer.disconnect();
  }, []);

  return null;
}
