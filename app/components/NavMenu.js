"use client";

import { useEffect, useState } from "react";

const aboutChecks = [
  "Mühasibatlıq və maliyyə uçotu",
  "Vergi bəyannamələri və öhdəlikləri",
  "Audit və maliyyə məsləhətləri",
];

export default function NavMenu({ services }) {
  const [open, setOpen] = useState(null);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") setOpen(null);
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  const itemProps = (key) => ({
    onMouseEnter: () => setOpen(key),
    onFocus: () => setOpen(key),
  });

  return (
    <nav
      className="main-nav"
      aria-label="Əsas menyu"
      onMouseLeave={() => setOpen(null)}
    >
      <div className="nav-item" {...itemProps("home")}>
        <a href="#home" className={open === "home" ? "is-active" : ""}>
          Ana səhifə
        </a>
        {open === "home" && (
          <div className="nav-popup" role="dialog" aria-label="Ana səhifə">
            <span className="nav-popup-kicker">Maliyyəci.az MMC</span>
            <h3>Maliyyə yükünü bizə həvalə edin.</h3>
            <p>
              Mühasibatlıq, vergi və audit xidmətləri ilə biznesinizin maliyyə
              proseslərini sistemli şəkildə idarə edirik.
            </p>
            <a className="nav-popup-link" href="#contact">
              Müraciət et <span aria-hidden="true">›</span>
            </a>
          </div>
        )}
      </div>

      <div className="nav-item" {...itemProps("services")}>
        <a href="#services" className={open === "services" ? "is-active" : ""}>
          Xidmətlər
        </a>
        {open === "services" && (
          <div className="nav-popup" role="dialog" aria-label="Xidmətlər">
            <span className="nav-popup-kicker">Xidmətlərimiz</span>
            <h3>Kompleks maliyyə həlləri</h3>
            <ul className="nav-popup-list">
              {services.map((service) => (
                <li key={service.title}>
                  <a href="#services">
                    <span className="nav-popup-icon">{service.icon}</span>
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
            <a className="nav-popup-link" href="#services">
              Bütün xidmətlər <span aria-hidden="true">›</span>
            </a>
          </div>
        )}
      </div>

      <div className="nav-item" {...itemProps("about")}>
        <a href="#about" className={open === "about" ? "is-active" : ""}>
          Haqqımızda
        </a>
        {open === "about" && (
          <div className="nav-popup" role="dialog" aria-label="Haqqımızda">
            <span className="nav-popup-kicker">Haqqımızda</span>
            <h3>Siz biznesinizə fokuslanın.</h3>
            <p>
              Maliyyəci.az MMC şirkətlərin mühasibatlıq, vergi və audit
              ehtiyacları üzrə xidmət göstərir.
            </p>
            <ul className="nav-popup-checks">
              {aboutChecks.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <div className="nav-item nav-item-contact" {...itemProps("contact")}>
        <a href="#contact" className={open === "contact" ? "is-active" : ""}>
          Əlaqə
        </a>
        {open === "contact" && (
          <div className="nav-popup nav-popup-contact" role="dialog" aria-label="Əlaqə">
            <span className="nav-popup-kicker">Birbaşa əlaqə</span>
            <h3>Bizimlə əlaqə saxlayın</h3>
            <a className="nav-popup-phone" href="tel:+994105171316">
              +994 10 517 13 16
            </a>
            <a
              className="nav-popup-link"
              href="https://wa.me/994105171316"
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp ilə yazın <span aria-hidden="true">›</span>
            </a>
            <div className="nav-popup-socials">
              <a
                href="https://instagram.com/maliyyeci.az_"
                target="_blank"
                rel="noopener noreferrer"
              >
                Instagram
              </a>
              <a
                href="https://www.tiktok.com/@maliyyeci.az"
                target="_blank"
                rel="noopener noreferrer"
              >
                TikTok
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
