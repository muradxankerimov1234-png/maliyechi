"use client";

import { useEffect } from "react";

export default function ScrollEffects() {
  useEffect(() => {
    document.documentElement.classList.add("js");

    const revealEls = Array.from(document.querySelectorAll("[data-reveal]"));
    const countEls = Array.from(document.querySelectorAll("[data-count-to]"));
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const setFinalValue = (el) => {
      const to = Number(el.dataset.countTo || 0);
      const prefix = el.dataset.countPrefix || "";
      const suffix = el.dataset.countSuffix || "";
      el.textContent = `${prefix}${to}${suffix}`;
    };

    if (reduceMotion || !("IntersectionObserver" in window)) {
      revealEls.forEach((el) => el.classList.add("is-visible"));
      countEls.forEach(setFinalValue);
      return;
    }

    const frames = new Set();

    const animateCount = (el) => {
      if (el.dataset.countDone === "true") return;
      el.dataset.countDone = "true";

      const to = Number(el.dataset.countTo || 0);
      const prefix = el.dataset.countPrefix || "";
      const suffix = el.dataset.countSuffix || "";
      const duration = Number(el.dataset.countDuration || 1400);
      const start = performance.now();

      el.textContent = `${prefix}0${suffix}`;

      const tick = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const value = Math.round(to * eased);
        el.textContent = `${prefix}${value}${suffix}`;

        if (progress < 1) {
          const frame = requestAnimationFrame(tick);
          frames.add(frame);
        }
      };

      const frame = requestAnimationFrame(tick);
      frames.add(frame);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          const el = entry.target;

          if (el.hasAttribute("data-reveal")) {
            el.classList.add("is-visible");
          }

          if (el.hasAttribute("data-count-to")) {
            animateCount(el);
          }

          observer.unobserve(el);
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );

    const targets = Array.from(
      new Set([...revealEls, ...countEls])
    );

    targets.forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
      frames.forEach((frame) => cancelAnimationFrame(frame));
    };
  }, []);

  return null;
}
