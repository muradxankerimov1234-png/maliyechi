"use client";

import { useState } from "react";

function ServiceCard({ service }) {
  const [open, setOpen] = useState(false);

  return (
    <article
      className={`card service-card ${open ? "open" : ""}`}
      onClick={() => setOpen((v) => !v)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          setOpen((v) => !v);
        }
      }}
      tabIndex={0}
      role="button"
      aria-expanded={open}
      aria-label={`${service.title} - ətraflı məlumat`}
    >
      <div className="icon">{service.icon}</div>
      <h3>{service.title}</h3>
      <p>{service.text}</p>
      <div className="card-more-hint">
        <span>{open ? "Gizlət" : "Ətraflı bax"}</span>
        <span className={`card-more-arrow ${open ? "is-open" : ""}`} aria-hidden="true">
          ›
        </span>
      </div>

      <div className="service-details" aria-hidden={!open}>
        <div className="service-details-inner">
          <div className="service-details-divider" aria-hidden="true" />
          {service.intro ? <p className="service-intro">{service.intro}</p> : null}

          {service.points && service.points.length > 0 ? (
            <div className="service-block">
              <p className="service-block-title">Göstərdiyimiz xidmətlər:</p>
              <ul>
                {service.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          ) : null}

          {service.offer ? (
            <div className="service-block">
              <p className="service-block-title">Biz nə təklif edirik?</p>
              <p className="service-offer">{service.offer}</p>
            </div>
          ) : null}
        </div>
      </div>
    </article>
  );
}

export default function ServiceCards({ services }) {
  return (
    <div className="cards">
      {services.map((service) => (
        <ServiceCard key={service.title} service={service} />
      ))}
    </div>
  );
}
