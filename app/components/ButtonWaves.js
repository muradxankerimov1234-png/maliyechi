"use client";

import { useEffect } from "react";

const HOVER_SELECTOR = [
  ".btn",
  ".main-nav .nav-item > a",
  ".mobile-nav-inner > a:not(.btn)",
  ".nav-popup-list a",
  ".nav-popup-link",
  ".nav-popup-phone",
  ".nav-popup-socials a",
  ".service-detail-btn",
  ".pkg-detail-btn",
  ".card",
  ".pkg-card",
  ".step",
  ".approach-item",
  ".rec-card",
  ".partner-logo",
  ".contact-row",
  ".footer-links a",
  ".contact-socials a",
  ".footer-marquee-group a",
].join(", ");

// Elements that get a tiny magnetic pull toward cursor
const MAGNETIC_SELECTOR = ".btn, .service-detail-btn, .pkg-detail-btn, .nav-popup-link, .partner-logo, .contact-row";

export default function ButtonWaves() {
  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reduceMotion) return;

    let activeEl = null;

    const ensureGlow = (el) => {
      let glow = el.querySelector(":scope > .fx-cursor-glow");
      if (!glow) {
        glow = document.createElement("span");
        glow.className = "fx-cursor-glow";
        glow.setAttribute("aria-hidden", "true");
        el.appendChild(glow);
      }
      return glow;
    };

    const setPos = (el, e) => {
      const r = el.getBoundingClientRect();
      if (!r.width || !r.height) return;
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      const px = (x / r.width) * 100;
      const py = (y / r.height) * 100;
      el.style.setProperty("--mx", `${x.toFixed(1)}px`);
      el.style.setProperty("--my", `${y.toFixed(1)}px`);
      el.style.setProperty("--mxp", `${px.toFixed(2)}%`);
      el.style.setProperty("--myp", `${py.toFixed(2)}%`);

      // subtle magnetic pull (max ~3px), only for selected elements
      if (el.matches(MAGNETIC_SELECTOR)) {
        const dx = ((x / r.width) - 0.5) * 6;
        const dy = ((y / r.height) - 0.5) * 6;
        el.style.setProperty("--mag-x", `${dx.toFixed(2)}px`);
        el.style.setProperty("--mag-y", `${dy.toFixed(2)}px`);
      }

      const glow = el.querySelector(":scope > .fx-cursor-glow");
      if (glow) {
        glow.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
      }
    };

    const clearEl = (el) => {
      if (!el) return;
      el.classList.remove("is-fx-hover", "is-fx-enter");
      el.style.removeProperty("--mx");
      el.style.removeProperty("--my");
      el.style.removeProperty("--mxp");
      el.style.removeProperty("--myp");
      el.style.removeProperty("--mag-x");
      el.style.removeProperty("--mag-y");
      const glow = el.querySelector(":scope > .fx-cursor-glow");
      if (glow) glow.remove();
      if (el.dataset.fxPos) {
        el.style.removeProperty("position");
        delete el.dataset.fxPos;
      }
      if (el.dataset.fxIso) {
        el.style.removeProperty("isolation");
        delete el.dataset.fxIso;
      }
      if (el._fxEnterTimer) {
        window.clearTimeout(el._fxEnterTimer);
        el._fxEnterTimer = 0;
      }
    };

    const activate = (el, e) => {
      if (el.classList.contains("btn") && !el.style.getPropertyValue("--wave-delay")) {
        const index = Array.prototype.indexOf.call(document.querySelectorAll(".btn"), el);
        el.style.setProperty("--wave-delay", `${-(((index * 3) % 7) * 0.19).toFixed(2)}s`);
      }
      const useGlow = !el.classList.contains("btn");
      if (useGlow) {
        const cs = window.getComputedStyle(el);
        if (cs.position === "static") {
          el.dataset.fxPos = "1";
          el.style.position = "relative";
        }
        if (cs.isolation !== "isolate" && !el.style.isolation) el.dataset.fxIso = "1";
        if (el.style.isolation !== "isolate") el.style.isolation = "isolate";
        ensureGlow(el);
      }

      // restart entry sweep each time pointer enters
      el.classList.remove("is-fx-enter");
      // force reflow to restart CSS animation
      void el.offsetWidth;
      el.classList.add("is-fx-enter", "is-fx-hover");
      if (el._fxEnterTimer) window.clearTimeout(el._fxEnterTimer);
      el._fxEnterTimer = window.setTimeout(() => {
        el.classList.remove("is-fx-enter");
        el._fxEnterTimer = 0;
      }, 700);

      setPos(el, e);
    };

    const onOver = (e) => {
      const el = e.target instanceof Element ? e.target.closest(HOVER_SELECTOR) : null;
      if (el === activeEl) {
        if (el) setPos(el, e);
        return;
      }
      if (activeEl) clearEl(activeEl);
      activeEl = el;
      if (!el) return;
      activate(el, e);
    };

    const onOut = (e) => {
      const el = e.target instanceof Element ? e.target.closest(HOVER_SELECTOR) : null;
      if (!el) return;
      const to = e.relatedTarget instanceof Element ? e.relatedTarget : null;
      if (to && el.contains(to)) return;
      if (activeEl === el) activeEl = null;
      clearEl(el);
    };

    const onLeaveWindow = () => {
      if (activeEl) {
        clearEl(activeEl);
        activeEl = null;
      }
    };

    const onCancel = () => onLeaveWindow();
    document.addEventListener("pointerover", onOver, { passive: true });
    document.addEventListener("pointermove", onOver, { passive: true });
    document.addEventListener("pointerout", onOut, { passive: true });
    window.addEventListener("blur", onLeaveWindow);
    document.addEventListener("mouseleave", onLeaveWindow);
    document.addEventListener("pointercancel", onCancel, { passive: true });

    return () => {
      document.removeEventListener("pointerover", onOver);
      document.removeEventListener("pointermove", onOver);
      document.removeEventListener("pointerout", onOut);
      window.removeEventListener("blur", onLeaveWindow);
      document.removeEventListener("mouseleave", onLeaveWindow);
      document.removeEventListener("pointercancel", onCancel);
      if (activeEl) clearEl(activeEl);
    };
  }, []);

  return null;
}
