"use client";

import { useEffect } from "react";

export function SectionMotion() {
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    if (!motion.matches || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        let delay = 0;
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          observer.unobserve(entry.target);
          // A link jump should land on visible content immediately.
          if (!motion.matches || entry.boundingClientRect.top < window.innerHeight / 2) continue;
          const target = entry.target as HTMLElement;
          target.style.setProperty("--step-delay", `${delay}ms`);
          target.classList.add("reveal-step");
          delay = Math.min(delay + 55, 165);
        }
      },
      { rootMargin: "0px 0px 20px" },
    );

    // Animate grid cells individually as they scroll into view on phones.
    const targets = document.querySelectorAll("main .reveal > :not(.grid, .enter), main .reveal > .grid > *");
    targets.forEach((target) => {
      if (target.getBoundingClientRect().top >= window.innerHeight) observer.observe(target);
    });
    return () => observer.disconnect();
  }, []);

  return null;
}
