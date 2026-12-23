"use client";

import { useEffect, useState } from "react";

export default function NavMenu({ services }) {
  const [open, setOpen] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setOpen(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    const previous = document.body.style.overflow;
    if (mobileOpen) document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [mobileOpen]);

  const itemProps = (key) => ({
    onMouseEnter: () => setOpen(key),
    onFocus: () => setOpen(key),
  });

  const closeAll = () => {
    setOpen(null);
    setMobileOpen(false);
  };

  return (
    <>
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
              <h3>Vergidə düzgün seçim, biznesdə etibarlı gələcək.</h3>
              <p>
                2023-cü ildə İlkin Kazımov tərəfindən təsis edilmiş Maliyyəçi.az
                MMC vergi və mühasibatlıq sahəsində peşəkar xidmətlər göstərir.
              </p>
              <a className="nav-popup-link" href="#contact">
                Müraciət et <span aria-hidden="true">→</span>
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
                Bütün xidmətlər <span aria-hidden="true">→</span>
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
              <h3>Maliyyəçi.az MMC</h3>
              <p>
                2023-cü ildə İlkin Kazımov tərəfindən təsis edilmiş şirkətimiz
                100-dən çox şirkətin etibarlı maliyyə tərəfdaşıdır.
              </p>
              <a className="nav-popup-link" href="#about">
                Ətraflı oxu <span aria-hidden="true">→</span>
              </a>
            </div>
          )}
        </div>

        <div className="nav-item" {...itemProps("reviews")}>
          <a
            href="#recommendations"
            className={open === "reviews" ? "is-active" : ""}
          >
            Rəylər
          </a>
          {open === "reviews" && (
            <div className="nav-popup" role="dialog" aria-label="Rəylər">
              <span className="nav-popup-kicker">Müştəri rəyləri</span>
              <h3>Güvənimizi təsdiqləyən rəsmi tövsiyyələr</h3>
              <p>
                Tərəfdaşlarımızın bizimlə iş təcrübəsi haqqında yazılı rəyləri
                və tövsiyyə məktubları.
              </p>
              <a className="nav-popup-link" href="#recommendations">
                Rəylərə bax <span aria-hidden="true">→</span>
              </a>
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
                WhatsApp ilə yazın <span aria-hidden="true">→</span>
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

      <button
        type="button"
        className={`nav-toggle${mobileOpen ? " is-open" : ""}`}
        aria-label={mobileOpen ? "Menyunu bağla" : "Menyunu aç"}
        aria-expanded={mobileOpen}
        onClick={() => setMobileOpen((v) => !v)}
      >
        <span />
        <span />
        <span />
      </button>

      {mobileOpen && (
        <div className="mobile-nav" role="dialog" aria-label="Mobil menyu">
          <div className="mobile-nav-inner">
            <span className="nav-popup-kicker">Maliyyəci.az MMC</span>
            <a href="#home" onClick={closeAll}>Ana səhifə</a>
            <a href="#services" onClick={closeAll}>Xidmətlər</a>
            <a href="#about" onClick={closeAll}>Haqqımızda</a>
            <a href="#recommendations" onClick={closeAll}>Rəylər</a>
            <a href="#contact" onClick={closeAll}>Əlaqə</a>
            <a className="mobile-nav-phone" href="tel:+994105171316" onClick={closeAll}>
              +994 10 517 13 16
            </a>
            <a
              className="btn"
              href="https://wa.me/994105171316"
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeAll}
            >
              Bizimlə əlaqə
            </a>
          </div>
        </div>
      )}
    </>
  );
}
