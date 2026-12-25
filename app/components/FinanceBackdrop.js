"use client";

import { useEffect, useRef } from "react";

export default function FinanceBackdrop({
  variant = "light",
  seed = 0,
  showChart = true,
  showNumbers = true,
  className = "",
}) {
  const rootRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reduceMotion) return;

    const section = root.closest("section, .trust, .partners-marquee, .values-marquee, footer, .hero");
    if (!section) return;

    let raf = 0;
    let tx = 0;
    let ty = 0;
    let cx = 0;
    let cy = 0;
    let active = false;

    const tick = () => {
      raf = 0;
      cx += (tx - cx) * 0.12;
      cy += (ty - cy) * 0.12;
      root.style.setProperty("--spot-x", `${cx.toFixed(1)}px`);
      root.style.setProperty("--spot-y", `${cy.toFixed(1)}px`);
      root.style.setProperty("--spot-o", active ? "1" : "0");
      if (active && (Math.abs(tx - cx) > 0.4 || Math.abs(ty - cy) > 0.4)) {
        raf = window.requestAnimationFrame(tick);
      }
    };

    const ensure = () => { if (!raf) raf = window.requestAnimationFrame(tick); };

    const onEnter = (e) => {
      const r = section.getBoundingClientRect();
      tx = e.clientX - r.left;
      ty = e.clientY - r.top;
      cx = tx;
      cy = ty;
      active = true;
      root.classList.add("is-spot-active");
      ensure();
    };

    const onMove = (e) => {
      const r = section.getBoundingClientRect();
      tx = e.clientX - r.left;
      ty = e.clientY - r.top;
      active = true;
      root.classList.add("is-spot-active");
      ensure();
    };

    const onLeave = () => {
      active = false;
      root.classList.remove("is-spot-active");
      ensure();
    };

    section.addEventListener("pointerenter", onEnter, { passive: true });
    section.addEventListener("pointermove", onMove, { passive: true });
    section.addEventListener("pointerleave", onLeave, { passive: true });

    return () => {
      section.removeEventListener("pointerenter", onEnter);
      section.removeEventListener("pointermove", onMove);
      section.removeEventListener("pointerleave", onLeave);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);
  // deterministic variety per section (no randomness at runtime -> stable SSR/CSR)
  const n = Math.abs(Number(seed) || 0);
  const pick = (arr, offset = 0) => arr[(n + offset) % arr.length];

  const chartPaths = [
    "M0,78 C80,72 120,84 200,62 C280,40 320,52 400,36 C480,20 560,34 640,18 C720,4 820,16 900,8 L900,100 L0,100 Z",
    "M0,82 C90,78 140,66 220,70 C300,74 360,46 440,52 C520,58 600,30 700,36 C780,42 840,18 900,14 L900,100 L0,100 Z",
    "M0,74 C70,80 150,68 230,58 C310,48 360,60 450,44 C540,28 620,40 720,24 C800,10 860,20 900,12 L900,100 L0,100 Z",
    "M0,86 C100,80 160,72 240,64 C320,56 380,62 470,46 C560,30 640,42 730,28 C820,14 860,22 900,10 L900,100 L0,100 Z",
  ];
  const linePaths = [
    "M0,78 C80,72 120,84 200,62 C280,40 320,52 400,36 C480,20 560,34 640,18 C720,4 820,16 900,8",
    "M0,82 C90,78 140,66 220,70 C300,74 360,46 440,52 C520,58 600,30 700,36 C780,42 840,18 900,14",
    "M0,74 C70,80 150,68 230,58 C310,48 360,60 450,44 C540,28 620,40 720,24 C800,10 860,20 900,12",
    "M0,86 C100,80 160,72 240,64 C320,56 380,62 470,46 C560,30 640,42 730,28 C820,14 860,22 900,10",
  ];

  const ticks = [
    "+15.8%",
    "2,450.00",
    "125.50",
    "100%",
    "2026",
    "2023",
    "+",
    "−",
    "×",
    "÷",
    "=",
    "%",
    "+4.2%",
    "1,280.00",
  ];

  // 6 numbers/symbols per section, positions/sizes vary by seed
  const items = Array.from({ length: 6 }, (_, i) => {
    const t = ticks[(n * 3 + i * 2) % ticks.length];
    const left = ((n * 17 + i * 19) % 88) + 4;
    const top = ((n * 13 + i * 23) % 72) + 10;
    const size = 12 + ((n * 7 + i * 11) % 18);
    const dur = 18 + ((n * 5 + i * 7) % 14);
    const delay = -((n * 3 + i * 5) % 18);
    const drift = ((i % 2 === 0 ? 1 : -1) * (10 + ((n + i * 3) % 18)));
    return { t, left, top, size, dur, delay, drift, key: `${n}-${i}` };
  });

  const uid = `fb${n}`;
  const line = pick(linePaths, 0);
  const area = pick(chartPaths, 0);
  const line2 = pick(linePaths, 1);
  const durMain = 16 + (n % 7) * 2;
  const durSub = 22 + (n % 5) * 3;
  const durWave = 14 + (n % 6) * 2;

  return (
    <div
      ref={rootRef}
      className={`finance-backdrop fb-${variant} ${className}`.trim()}
      aria-hidden="true"
    >
      <div className="fb-mouse-spot" />
      <div
        className="fb-glow fb-glow-a"
        style={{ animationDuration: `${24 + (n % 7) * 3}s` }}
      />
      <div
        className="fb-glow fb-glow-b"
        style={{ animationDuration: `${30 + (n % 5) * 4}s`, animationDelay: `-${(n % 9) * 2}s` }}
      />
      <div
        className="fb-wave"
        style={{ animationDuration: `${durWave}s`, animationDelay: `-${(n % 6) * 2}s` }}
      />

      {showChart && (
        <svg
          className="fb-chart"
          viewBox="0 0 900 100"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id={`${uid}-line`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#850E27" stopOpacity="0" />
              <stop offset="20%" stopColor="#C51F3A" stopOpacity="0.9" />
              <stop offset="55%" stopColor="#F52E4D" stopOpacity="1" />
              <stop offset="85%" stopColor="#C51F3A" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#850E27" stopOpacity="0" />
            </linearGradient>
            <linearGradient id={`${uid}-fill`} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#F52E4D" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#F52E4D" stopOpacity="0" />
            </linearGradient>
          </defs>

          <g className="fb-grid">
            {[0, 25, 50, 75, 100].map((y) => (
              <line key={`hy${y}`} x1="0" y1={y} x2="900" y2={y} />
            ))}
            {[0, 100, 200, 300, 400, 500, 600, 700, 800, 900].map((x) => (
              <line key={`vx${x}`} x1={x} y1="0" x2={x} y2="100" />
            ))}
          </g>

          <path className="fb-area" d={area} fill={`url(#${uid}-fill)`} />
          <path
            className="fb-line fb-line-sub"
            d={line2}
            style={{ animationDuration: `${durSub}s` }}
          />
          <path className="fb-line fb-line-main" d={line} stroke={`url(#${uid}-line)`} />
          <path
            className="fb-line fb-line-run"
            d={line}
            style={{ animationDuration: `${durMain}s` }}
          />
        </svg>
      )}

      {showNumbers && (
        <div className="fb-tickers">
          {items.map((it) => (
            <span
              key={it.key}
              className="fb-tick"
              style={{
                left: `${it.left}%`,
                top: `${it.top}%`,
                fontSize: `${it.size}px`,
                animationDuration: `${it.dur}s`,
                animationDelay: `${it.delay}s`,
                "--drift": `${it.drift}px`,
              }}
            >
              {it.t}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
