"use client";

import { useEffect } from "react";

export default function ButtonWaves() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const onMove = (e) => {
      const btn = e.target instanceof Element ? e.target.closest(".btn") : null;
      if (!btn) return;

      if (!btn.style.getPropertyValue("--wave-delay")) {
        const index = Array.prototype.indexOf.call(
          document.querySelectorAll(".btn"),
          btn
        );
        btn.style.setProperty("--wave-delay", `${-(((index * 3) % 7) * 0.19).toFixed(2)}s`);
      }

      const r = btn.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) return;
      btn.style.setProperty("--mx", `${(e.clientX - r.left).toFixed(1)}px`);
      btn.style.setProperty("--my", `${(e.clientY - r.top).toFixed(1)}px`);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return null;
}
