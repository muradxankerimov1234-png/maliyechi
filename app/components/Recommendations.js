"use client";

import { useCallback, useEffect, useState } from "react";
import FinanceBackdrop from "./FinanceBackdrop";

const letters = [
  {
    src: "/assets/recommendations/tovsiyye-mektubu-1.jpg",
    alt: "Tövsiyyə məktubu 1",
    label: "Tövsiyyə məktubu 01",
  },
  {
    src: "/assets/recommendations/tovsiyye-mektubu-2.jpg",
    alt: "Tövsiyyə məktubu 2",
    label: "Tövsiyyə məktubu 02",
  },
  {
    src: "/assets/recommendations/tovsiyye-mektubu-3.jpg",
    alt: "Tövsiyyə məktubu 3",
    label: "Tövsiyyə məktubu 03",
  },
];

export default function Recommendations() {
  const [active, setActive] = useState(null);

  const close = useCallback(() => setActive(null), []);
  const step = useCallback((dir) => {
    setActive((current) =>
      current === null
        ? null
        : (current + dir + letters.length) % letters.length
    );
  }, []);

  useEffect(() => {
    if (active === null) return;

    const onKeyDown = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [active, close, step]);

  return (
    <section className="recommendations" id="recommendations">
      <FinanceBackdrop variant="light" seed={10} className="fb-soft" />
      <div className="wrap">
        <div className="section-head" data-reveal>
          <span className="kicker">MÜŞTƏRİ RƏYLƏRİ</span>
          <h2>Müştərilərimizin rəyləri</h2>
          <p>
            Bizimlə əməkdaşlıq edən müştərilərimizin məmnuniyyəti bizim üçün ən
            böyük dəyərdir. Tərəfdaşlarımızın yazılı tövsiyyə məktubları.
          </p>
        </div>

        <div className="rec-grid">
          {letters.map((item, index) => (
            <button
              type="button"
              className="rec-card"
              key={item.src}
              onClick={() => setActive(index)}
              aria-label={`${item.label} - böyütmək üçün aç`}
            >
              <span className="rec-paper">
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  decoding="async"
                />
              </span>
              <span className="rec-caption">
                <span>{item.label}</span>
                <span className="rec-zoom" aria-hidden="true">↗</span>
              </span>
            </button>
          ))}
        </div>
      </div>

      {active !== null && (
        <div
          className="rec-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={letters[active].alt}
          onClick={close}
        >
          <button
            type="button"
            className="rec-lightbox-close"
            onClick={close}
            aria-label="Bağla"
          >
            ×
          </button>
          <button
            type="button"
            className="rec-lightbox-nav prev"
            onClick={(e) => {
              e.stopPropagation();
              step(-1);
            }}
            aria-label="Əvvəlki məktub"
          >
            ‹
          </button>
          <div
            className="rec-lightbox-inner"
            onClick={(e) => e.stopPropagation()}
          >
            <img src={letters[active].src} alt={letters[active].alt} />
            <span className="rec-lightbox-caption">
              {letters[active].label} · {active + 1} / {letters.length}
            </span>
          </div>
          <button
            type="button"
            className="rec-lightbox-nav next"
            onClick={(e) => {
              e.stopPropagation();
              step(1);
            }}
            aria-label="Növbəti məktub"
          >
            ›
          </button>
        </div>
      )}
    </section>
  );
}
