"use client";

import { useEffect, useState } from "react";
import RichText from "./RichText";
import { serviceDetails } from "../data/serviceDetails";

export default function ServiceDetails() {
  const [active, setActive] = useState(null);

  useEffect(() => {
    if (active === null) return;

    const onKeyDown = (e) => {
      if (e.key === "Escape") setActive(null);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [active]);

  const item = active === null ? null : serviceDetails[active];

  return (
    <div className="service-details-row">
      <div className="section-head" data-reveal>
        <span className="kicker">İstiqamətlərimiz</span>
        <h2>Hər xidmət üzrə əlavə məlumatlar</h2>
        <p>
          Aşağıdakı düymələrdən birinə toxunun — göstərdiyimiz işlər və
          yanaşımız açılsın.
        </p>
      </div>

      <div className="service-detail-btns" role="group" aria-label="Xidmət istiqamətləri">
        {serviceDetails.map((entry, index) => (
          <button
            key={entry.title}
            type="button"
            className={`service-detail-btn btn${active === index ? " is-active" : ""}`}
            aria-haspopup="dialog"
            aria-expanded={active === index}
            onClick={() => setActive(index)}
          >
            <span>{entry.title}</span>
            <span className="service-detail-arrow" aria-hidden="true">
              ›
            </span>
          </button>
        ))}
      </div>

      {item && (
        <div
          className="service-modal-overlay"
          role="dialog"
          aria-modal="true"
          aria-label={item.title}
          onClick={() => setActive(null)}
        >
          <div className="service-modal" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="service-modal-close"
              onClick={() => setActive(null)}
              aria-label="Bağla"
            >
              ×
            </button>

            <div className="service-modal-scroll">
              <div className="service-modal-head">
                <div className="icon">{item.icon}</div>
                <div>
                  <p className="service-modal-kicker">Xidmət haqqında</p>
                  <h3>{item.title}</h3>
                </div>
              </div>

              <RichText text={item.content} className="modal-details" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
