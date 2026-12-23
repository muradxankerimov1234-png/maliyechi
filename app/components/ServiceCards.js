"use client";

import { useEffect, useState } from "react";
import RichText from "./RichText";
import ServiceIcon from "./ServiceIcon";

function ServiceCard({ service, onOpen, index }) {
  return (
    <article
      className="card service-card"
      data-reveal
      style={{ transitionDelay: `${index * 80}ms` }}
      onClick={() => onOpen(service)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onOpen(service);
        }
      }}
      tabIndex={0}
      role="button"
      aria-haspopup="dialog"
      aria-label={`${service.title} - ətraflı məlumat`}
    >
      <div className="icon">
        {service.iconSvg ? <ServiceIcon name={service.iconSvg} /> : service.icon}
      </div>
      <h3>{service.title}</h3>
      <div className="card-text">
        <RichText text={service.card} />
      </div>
      <div className="card-more-hint">
        <span>Ətraflı bax</span>
        <span className="card-more-arrow" aria-hidden="true">
          ›
        </span>
      </div>
    </article>
  );
}

export default function ServiceCards({ services }) {
  const [active, setActive] = useState(null);

  useEffect(() => {
    if (!active) return;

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

  return (
    <>
      <div className="cards">
        {services.map((service, index) => (
          <ServiceCard
            key={service.title}
            service={service}
            index={index}
            onOpen={setActive}
          />
        ))}
      </div>

      {active && (
        <div
          className="service-modal-overlay"
          role="dialog"
          aria-modal="true"
          aria-label={active.title}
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
                <div className="icon">
                  {active.iconSvg ? <ServiceIcon name={active.iconSvg} /> : active.icon}
                </div>
                <div>
                  <p className="service-modal-kicker">Xidmət haqqında</p>
                  <h3>{active.title}</h3>
                </div>
              </div>

              <RichText text={active.card} className="modal-card-text" />
              <RichText text={active.content} className="modal-details" />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
