"use client";

import { useEffect, useState } from "react";

const PHRASES = [
  { text: "Maliyyəniz etibarlı əllərdədir.", dir: "from-left" },
  { text: "Biz hesablayırıq, siz biznesinizi böyüdürsünüz.", dir: "from-right" },
  { text: "Dəqiq uçot, düzgün qərarlar, etibarlı gələcək.", dir: "from-bottom" },
  { text: "Biznesinizin maliyyə tərəfdaşı.", dir: "from-left" },
];

export default function IntroOverlay() {
  const [show, setShow] = useState(false);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    // Show once per page load/refresh (not looped after it finishes).
    setShow(true);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const t1 = window.setTimeout(() => setLeaving(true), 4200);
    const t2 = window.setTimeout(() => {
      setShow(false);
      document.body.style.overflow = "";
    }, 4900);

    const failsafe = window.setTimeout(() => {
      setShow(false);
      document.body.style.overflow = "";
    }, 6500);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(failsafe);
      // Restore scroll; never leave body locked.
      document.body.style.overflow = prevOverflow === "hidden" ? "" : prevOverflow;
      if (document.body.style.overflow === "hidden") document.body.style.overflow = "";
    };
  }, []);

  useEffect(() => {
    if (!show) {
      document.body.style.overflow = "";
    }
  }, [show]);

  if (!show) return null;

  return (
    <div className={`intro-overlay${leaving ? " is-leaving" : ""}`} aria-hidden="true">
      <div className="intro-bg">
        <div className="intro-glow intro-glow-a" />
        <div className="intro-glow intro-glow-b" />
        <div className="intro-chart">
          <svg viewBox="0 0 1200 500" preserveAspectRatio="none">
            <defs>
              <linearGradient id="introLineG" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#8b2635" stopOpacity="0" />
                <stop offset="50%" stopColor="#8b2635" stopOpacity="0.55" />
                <stop offset="100%" stopColor="#8b2635" stopOpacity="0" />
              </linearGradient>
            </defs>
            <g className="intro-chart-grid">
              <line x1="0" y1="420" x2="1200" y2="420" />
              <line x1="0" y1="340" x2="1200" y2="340" />
              <line x1="0" y1="260" x2="1200" y2="260" />
              <line x1="0" y1="180" x2="1200" y2="180" />
              <line x1="0" y1="100" x2="1200" y2="100" />
            </g>
            <polyline className="intro-line intro-line-1" points="0,380 120,350 240,365 360,290 480,310 600,240 720,260 840,190 960,210 1080,140 1200,160" />
            <polyline className="intro-line intro-line-2" points="0,430 100,410 220,420 340,360 460,375 580,320 700,340 820,280 940,300 1060,250 1200,270" />
            <polyline className="intro-line intro-line-3" points="0,450 150,445 300,430 420,400 560,410 680,370 800,390 920,350 1040,360 1200,330" />
          </svg>
        </div>
        <div className="intro-bars" aria-hidden="true">
          <span /><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /><span />
        </div>
      </div>

      <div className="intro-content">
        <p className="intro-kicker">Maliyyəçi.az MMC</p>

        <h1 className="intro-slogan">
          <span className="intro-slogan-main">Bizimlə birgə</span>
          <span className="intro-slogan-accent">hər şey daha rahatdır!</span>
        </h1>

        <div className="intro-phrases" aria-label="Xidmət şüarları">
          {PHRASES.map((p, i) => (
            <p className={`intro-phrase ${p.dir}`} key={p.text} style={{ animationDelay: `${0.9 + i * 0.55}s` }}>
              {p.text}
            </p>
          ))}
        </div>

        <div className="intro-brand">
          <div className="intro-brand-mark">
            <span className="intro-brand-name">MALIYYƏÇİ.AZ</span>
            <span className="intro-brand-line" aria-hidden="true" />
          </div>
          <p className="intro-brand-sub">Biznesiniz üçün etibarlı maliyyə həlləri.</p>
        </div>
      </div>
    </div>
  );
}
