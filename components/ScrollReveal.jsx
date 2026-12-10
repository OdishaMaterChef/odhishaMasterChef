"use client";

import { useEffect } from "react";

// Fades sections (and staggered groups) up into view as the page scrolls.
// - Only elements still below the fold are hidden, so nothing visible on load flickers.
// - Without JS, or with reduced motion, everything simply stays visible.
// - The helper classes are removed after the animation so hover transitions keep working.
const SECTIONS = "main > section, footer";
const GROUPS = "[data-reveal-group]";

export default function ScrollReveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;

    const belowFold = (el) => el.getBoundingClientRect().top > window.innerHeight * 0.92;

    const targets = [];
    document.querySelectorAll(SECTIONS).forEach((el) => {
      if (el.id === "home") return; // hero has its own entrance animation
      if (belowFold(el)) targets.push({ el, delay: 0 });
    });
    document.querySelectorAll(GROUPS).forEach((group) => {
      Array.from(group.children).forEach((child, i) => {
        if (belowFold(child)) targets.push({ el: child, delay: Math.min(i, 6) * 110 });
      });
    });

    const cleanup = (el) => {
      el.classList.remove("reveal", "is-visible");
      el.style.removeProperty("transition-delay");
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          observer.unobserve(el);
          el.classList.add("is-visible");
          const delay = parseInt(el.style.transitionDelay || "0", 10) || 0;
          window.setTimeout(() => cleanup(el), delay + 1700); // leave time for the underline draw
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
    );

    targets.forEach(({ el, delay }) => {
      el.classList.add("reveal");
      if (delay) el.style.transitionDelay = `${delay}ms`;
      observer.observe(el);
    });

    return () => {
      observer.disconnect();
      targets.forEach(({ el }) => cleanup(el));
    };
  }, []);

  return null;
}
