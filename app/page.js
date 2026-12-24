import Image from "next/image";
import FooterYear from "./components/FooterYear";
import ServiceCards from "./components/ServiceCards";
import ServiceDetails from "./components/ServiceDetails";
import ServicePackages from "./components/ServicePackages";
import ScrollEffects from "./components/ScrollEffects";
import NavMenu from "./components/NavMenu";
import ServiceIcon from "./components/ServiceIcon";
import {
  PhoneIcon,
  WhatsAppIcon,
  InstagramIcon,
} from "./components/ContactIcons";
import RichText from "./components/RichText";
import Recommendations from "./components/Recommendations";
import IntroOverlay from "./components/IntroOverlay";
import { services, aboutContent } from "./data/serviceContent";
import { featuredServices, extraServices } from "./data/featuredServices";

const stats = [
  { value: 100, suffix: "+", label: "Şirkətə dəstək", icon: "company" },
  { value: 3, suffix: "+ il", label: "Təcrübə", icon: "experience" },
  { value: 100, suffix: "%", label: "Etibarlılıq", icon: "trust" },
  { value: 24, suffix: "/7", label: "Dəstək", icon: "support" },
];

const steps = [
  { number: 1, label: "MÜRACİƏT", title: "Müraciət edin", text: "Biz sizi dinləyək!", icon: "support" },
  { number: 2, label: "TƏHLİL", title: "Təhlil edək", text: "Vergi risklərinizi müəyyənləşdirək!", icon: "audit" },
  { number: 3, label: "HƏLL", title: "Həll təklif edək", text: "Sizə uyğun vergi strategiyası hazırlayaq!", icon: "advisory" },
  { number: 4, label: "ƏMƏKDAŞLIQ", title: "Əməkdaşlığa başlayaq", text: "Rəsmi və şəffaf xidmət göstərək!", icon: "trust" },
  { number: 5, label: "NƏTİCƏ", title: "Biz idarə edək", text: "Siz biznesinizin inkişafına fokuslanın!", icon: "experience" },
];

const approaches = [
  {
    title: "Biz sizin görmədiklərinizi görür və həll edirik.",
    text: "Maliyyə sənədlərinizdə və hesabatlarınızda gizli qalan riskləri, uyğunsuzluqları və çatışmazlıqları vaxtında aşkar edir, onların aradan qaldırılması üçün konkret addımlar təqdim edirik.",
  },
  {
    title: "Gələcəkdə yarana biləcək problemləri araşdırır, ilkin tətbirlər alırıq.",
    text: "Qabaqlayıcı təhlil və düzgün planlama ilə mümkün riskləri əvvəlcədən müəyyənləşdirir, biznesinizin maliyyə təhlükəsizliyini gücləndiririk.",
  },
];

const checks = [
  "100-dən çox şirkətin etibarlı tərəfdaşı",
  "Vergi məsələlərinin həlli",
  "Peşəkar audit xidmətləri",
  "Maliyyə məsləhətləri",
];

const values = [
  "Peşəkarlıq",
  "Şəffaflıq",
  "Sürət",
  "Təcrübə",
  "Nəticə",
  "Etibarlılıq",
];

export default function Home() {
  return (
    <>
      <IntroOverlay />
      <ScrollEffects />

      <header className="site-header">
        <div className="header-anim-bg" aria-hidden="true">
          <span className="header-glow header-glow-a" />
          <span className="header-glow header-glow-b" />
        </div>
        <div className="wrap nav">
          <a className="brand" href="#home">
            <span className="brand-mark" aria-hidden="true">
              <Image
                src="/assets/brand-mark.png"
                alt=""
                width={512}
                height={512}
                priority
                unoptimized
              />
            </span>
            <span className="brand-name">Maliyyə<span>çi.az</span></span>
          </a>
          <NavMenu services={services} />
          <div className="nav-side">
            <a className="nav-phone" href="tel:+994105171316">
              +994 10 517 13 16
            </a>
            <a
              className="btn header-cta"
              href="https://wa.me/994105171316"
              target="_blank"
              rel="noopener noreferrer"
            >
              Bizimlə əlaqə
            </a>
          </div>
        </div>
      </header>

      <main>
        {/* HERO */}
        <section className="hero" id="home">
          <div className="hero-graphics" aria-hidden="true">
            <svg viewBox="0 0 1440 720" preserveAspectRatio="xMidYMid slice">
              <defs>
                <linearGradient id="heroChartG" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#850E27" stopOpacity="0" />
                  <stop offset="35%" stopColor="#C51F3A" stopOpacity="0.9" />
                  <stop offset="75%" stopColor="#F52E4D" stopOpacity="0.95" />
                  <stop offset="100%" stopColor="#850E27" stopOpacity="0" />
                </linearGradient>
              </defs>
              <g className="hero-grid">
                <line x1="0" y1="120" x2="1440" y2="120" />
                <line x1="0" y1="240" x2="1440" y2="240" />
                <line x1="0" y1="360" x2="1440" y2="360" />
                <line x1="0" y1="480" x2="1440" y2="480" />
                <line x1="0" y1="600" x2="1440" y2="600" />
                <line x1="240" y1="0" x2="240" y2="720" />
                <line x1="480" y1="0" x2="480" y2="720" />
                <line x1="720" y1="0" x2="720" y2="720" />
                <line x1="960" y1="0" x2="960" y2="720" />
                <line x1="1200" y1="0" x2="1200" y2="720" />
              </g>
              <polyline className="hero-chart-line hero-chart-line-main" points="0,610 120,570 240,590 360,500 480,520 600,420 720,445 840,340 960,365 1080,260 1200,285 1320,175 1440,195" />
              <polyline className="hero-chart-line hero-chart-line-sub" points="0,660 160,635 320,645 480,585 640,600 800,520 960,535 1120,455 1280,470 1440,395" />
              <circle cx="1080" cy="260" r="5" fill="#F52E4D" />
              <circle cx="1320" cy="175" r="6" fill="#C51F3A" />
            </svg>
          </div>
          <div className="wrap hero-inner">
            <div className="hero-copy">
              <span className="hero-eyebrow" data-reveal>
                PEŞƏKAR MƏSLƏHƏT, ETİBARLI HƏLL
              </span>
              <h1 data-reveal style={{ transitionDelay: "80ms" }}>
                Bütün maliyyə işlərinizdə <em>etibarlı</em> tərəfdaşınız!
              </h1>
              <p data-reveal style={{ transitionDelay: "160ms" }}>
                Maliyyəçi.az MMC olaraq, 100-dən çox şirkətin etibarlı maliyyə
                tərəfdaşı kimi peşəkar xidmətlər təqdim edirik.
              </p>
              <div className="hero-actions" data-reveal style={{ transitionDelay: "240ms" }}>
                <a className="btn" href="#services">
                  Xidmətlərimiz
                </a>
                <a className="btn outline" href="#contact">
                  Əlaqə saxlayın
                </a>
              </div>
              <ul className="hero-perks" data-reveal style={{ transitionDelay: "320ms" }}>
                <li>Peşəkar komanda</li>
                <li>Güvənli əməkdaşlıq</li>
                <li>Müasir yanaşma</li>
              </ul>
            </div>

            <div className="hero-visual" data-reveal style={{ transitionDelay: "180ms" }}>
              <div className="hero-building">
                <Image
                  src="/assets/hero-building.jpg"
                  alt="Müasir şüşə fasadlı biznes binası"
                  width={1200}
                  height={800}
                  priority
                  unoptimized
                />
                <div className="hero-brand-badge">
                  <span className="hero-brand-kicker">Maliyyəçi.az MMC</span>
                  <strong>Maliyyəçi.az</strong>
                  <span className="hero-brand-line" aria-hidden="true" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section className="about" id="about">
          <div className="wrap">
            <div className="about-grid">
              <div className="about-left">
                <div className="about-photo" data-reveal>
                  <Image
                    src="/assets/about-desk.jpg"
                    alt="Maliyyə və mühasibatlıq iş masası"
                    width={1200}
                    height={689}
                    unoptimized
                  />
                </div>
                <div className="about-logo-card" data-reveal>
                  <Image
                    src="/assets/brand/hero-bg-logo.jpg"
                    alt="Maliyyəçi.az MMC loqosu"
                    width={1280}
                    height={896}
                    unoptimized
                  />
                </div>
              </div>

              <div className="about-copy" data-reveal>
                <span className="kicker">HAQQIMIZDA</span>
                <h2>Maliyyəçi.az MMC</h2>
                <p className="about-lead">
                  Şirkətimiz 2023-cü ildə <strong>İlkin Kazımov</strong>{" "}
                  tərəfindən təsis edilmişdir. Müasir maliyyə yanaşmaları ilə
                  fərdlərə və şirkətlərə etibarlı, peşəkar və keyfiyyətli
                  xidmətlər göstəririk.
                </p>

                <ul className="checks">
                  {checks.map((check) => (
                    <li key={check}>{check}</li>
                  ))}
                </ul>

                <div className="founder">
                  <span className="founder-label">Təsisçi</span>
                  <strong>İlkin Kazımov</strong>
                  <span className="founder-divider" aria-hidden="true" />
                  <span className="founder-year">2023</span>
                </div>

                <div className="hero-actions">
                  <a className="btn" href="#contact">
                    Ətraflı məlumat
                  </a>
                  <a className="btn outline" href="#services">
                    Xidmətlərimiz
                  </a>
                </div>
              </div>
            </div>

            <div className="about-detail" data-reveal>
              <div className="about-detail-head">
                <span className="kicker">Fəaliyyətimiz</span>
                <h3>Vergidə düzgün seçim, biznesdə etibarlı gələcək</h3>
              </div>
              <RichText text={aboutContent} className="about-text" />
            </div>

            <div className="about-panel" data-reveal>
              <div className="about-panel-content">
                <span className="eyebrow">Maliyyə dünyasının aydın yolu</span>
                <div className="big" data-count-to={100} data-count-suffix="+">
                  100+
                </div>
                <p>
                  Şirkətin etibarlı vergi və mühasibatlıq tərəfdaşı olmağı
                  hədəfləyən peşəkar xidmət yanaşması.
                </p>
              </div>
              <Image
                src="/assets/finance-insight.svg"
                alt=""
                aria-hidden="true"
                width={210}
                height={210}
                className="about-panel-art"
                unoptimized
              />
              <strong>Maliyyəci.az MMC</strong>
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section className="services" id="services">
          <div className="wrap">
            <div className="section-head" data-reveal>
              <span className="kicker">XİDMƏTLƏRİMİZ</span>
              <h2>Təklif etdiyimiz əsas xidmətlər</h2>
              <p>
                Maliyyəçi.az MMC olaraq, biznesinizin maliyyə sağlamlığını
                təmin edirik.
              </p>
            </div>

            <ServiceCards services={featuredServices} />

            <div className="extra-services">
              <div className="extra-services-head" data-reveal>
                <span className="kicker">Digər xidmətlərimiz</span>
                <h3>Hüquqi və kadr uçotu dəstəyi</h3>
              </div>
              <ServiceCards services={extraServices} />
            </div>

            <ServiceDetails />
            <ServicePackages />
          </div>
        </section>

        {/* STATS */}
        <section className="stats" aria-label="Statistika">
          <div className="wrap stats-grid">
            {stats.map((item, index) => (
              <div
                className="stat-item"
                key={item.label}
                data-reveal
                style={{ transitionDelay: `${index * 90}ms` }}
              >
                <span className="stat-icon" aria-hidden="true">
                  <ServiceIcon name={item.icon} size={24} />
                </span>
                <strong
                  data-count-to={item.value}
                  data-count-suffix={item.suffix}
                  data-count-duration={1200 + index * 180}
                >
                  {item.value}
                  {item.suffix}
                </strong>
                <span className="stat-label">{item.label}</span>
              </div>
            ))}
          </div>
        </section>

        {/* PROCESS */}
        <section className="process">
          <div className="wrap">
            <div className="section-head" data-reveal>
              <span className="kicker">Əməkdaşlıq prosesi</span>
              <h2>Bizimlə əməkdaşlıq necə başlayır?</h2>
              <p>Müraciətdən nəticəyədək sadə və şəffaf yol.</p>
            </div>
            <div className="steps-wrap">
              <div className="steps-line" aria-hidden="true" />
              <div className="steps steps-5">
                {steps.map((step, index) => (
                  <div
                    className="step"
                    key={step.label}
                    data-reveal
                    style={{ transitionDelay: `${index * 120}ms` }}
                  >
                    <span className="step-icon" aria-hidden="true">
                      <ServiceIcon name={step.icon} size={22} />
                    </span>
                    <b>
                      <span
                        data-count-to={step.number}
                        data-count-prefix="0"
                        data-count-duration={900 + index * 200}
                      >
                        0{step.number}
                      </span>{" "}
                      / {step.label}
                    </b>
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                  </div>
                ))}
              </div>
            </div>
            <p className="process-slogan" data-reveal>
              <strong>Maliyyəçi.az – Vergi yükünüzü azaldın, qazancınızı qoruyun!</strong>
            </p>
          </div>
        </section>

        {/* STATE LOGOS */}
        <div className="partners-marquee" aria-label="Dövlət qurumları">
          <div className="wrap">
            <p className="partners-kicker">Dövlət qurumları və rəsmi portallar</p>
          </div>
          <div className="partners-track">
            <div className="partners-group">
              <a className="partner-logo" key={`Dövlət Vergi Xidməti`} href="https://www.taxes.gov.az/" target="_blank" rel="noopener noreferrer" aria-label="Dövlət Vergi Xidməti" title="Dövlət Vergi Xidməti"><img src="/assets/logos/dovlet-vergi-xidmeti.png" alt="Dövlət Vergi Xidməti" loading="lazy" decoding="async" /></a>
              <a className="partner-logo" key={`İqtisadiyyat Nazirliyi`} href="https://economy.gov.az/" target="_blank" rel="noopener noreferrer" aria-label="İqtisadiyyat Nazirliyi" title="İqtisadiyyat Nazirliyi"><img src="/assets/logos/iqtisadiyyat-nazirliyi.png" alt="İqtisadiyyat Nazirliyi" loading="lazy" decoding="async" /></a>
              <a className="partner-logo" key={`Dövlət Gömrük Komitəsi`} href="https://customs.gov.az/" target="_blank" rel="noopener noreferrer" aria-label="Dövlət Gömrük Komitəsi" title="Dövlət Gömrük Komitəsi"><img src="/assets/logos/dovlet-gomruk-komitesi.png" alt="Dövlət Gömrük Komitəsi" loading="lazy" decoding="async" /></a>
              <a className="partner-logo" key={`Dövlət Statistika Komitəsi`} href="https://www.stat.gov.az/" target="_blank" rel="noopener noreferrer" aria-label="Dövlət Statistika Komitəsi" title="Dövlət Statistika Komitəsi"><img src="/assets/logos/azstat.png" alt="Dövlət Statistika Komitəsi" loading="lazy" decoding="async" /></a>
              <a className="partner-logo" key={`Əmək və Əhalinin Sosial Müdafiəsi Nazirliyi`} href="https://sosial.gov.az/" target="_blank" rel="noopener noreferrer" aria-label="Əmək və Əhalinin Sosial Müdafiəsi Nazirliyi" title="Əmək və Əhalinin Sosial Müdafiəsi Nazirliyi"><img src="/assets/logos/emek-ve-ehalinin-sosial-mudafiesi.png" alt="Əmək və Əhalinin Sosial Müdafiəsi Nazirliyi" loading="lazy" decoding="async" /></a>
              <a className="partner-logo" key={`Dövlət Xəzinədarlığı Agentliyi`} href="https://dxa.gov.az/" target="_blank" rel="noopener noreferrer" aria-label="Dövlət Xəzinədarlığı Agentliyi" title="Dövlət Xəzinədarlığı Agentliyi"><img src="/assets/logos/dovlet-xezinesi.png" alt="Dövlət Xəzinədarlığı Agentliyi" loading="lazy" decoding="async" /></a>
              <a className="partner-logo" key={`Elektron Hökumət`} href="https://www.e-gov.az/" target="_blank" rel="noopener noreferrer" aria-label="Elektron Hökumət" title="Elektron Hökumət"><img src="/assets/logos/ehok.png" alt="Elektron Hökumət" loading="lazy" decoding="async" /></a>
              <a className="partner-logo" key={`ASAN İmza`} href="https://asanimza.az/" target="_blank" rel="noopener noreferrer" aria-label="ASAN İmza" title="ASAN İmza"><img src="/assets/logos/asan-imza.png" alt="ASAN İmza" loading="lazy" decoding="async" /></a>
              <a className="partner-logo" key={`e-taxes.gov.az`} href="https://e-taxes.gov.az/" target="_blank" rel="noopener noreferrer" aria-label="e-taxes.gov.az" title="e-taxes.gov.az"><img src="/assets/logos/e-taxes.png" alt="e-taxes.gov.az" loading="lazy" decoding="async" /></a>
              <a className="partner-logo" key={`Azərbaycan Respublikası Ticarət Palatası`} href="https://chamber.az/" target="_blank" rel="noopener noreferrer" aria-label="Azərbaycan Respublikası Ticarət Palatası" title="Azərbaycan Respublikası Ticarət Palatası"><img src="/assets/logos/ticaret-palatasi.png" alt="Azərbaycan Respublikası Ticarət Palatası" loading="lazy" decoding="async" /></a>
            </div>
            <div className="partners-group" aria-hidden="true">
              <a className="partner-logo" key={`dup-Dövlət Vergi Xidməti`} href="https://www.taxes.gov.az/" target="_blank" rel="noopener noreferrer" aria-label="Dövlət Vergi Xidməti" title="Dövlət Vergi Xidməti" tabIndex={-1}><img src="/assets/logos/dovlet-vergi-xidmeti.png" alt="Dövlət Vergi Xidməti" loading="lazy" decoding="async" /></a>
              <a className="partner-logo" key={`dup-İqtisadiyyat Nazirliyi`} href="https://economy.gov.az/" target="_blank" rel="noopener noreferrer" aria-label="İqtisadiyyat Nazirliyi" title="İqtisadiyyat Nazirliyi" tabIndex={-1}><img src="/assets/logos/iqtisadiyyat-nazirliyi.png" alt="İqtisadiyyat Nazirliyi" loading="lazy" decoding="async" /></a>
              <a className="partner-logo" key={`dup-Dövlət Gömrük Komitəsi`} href="https://customs.gov.az/" target="_blank" rel="noopener noreferrer" aria-label="Dövlət Gömrük Komitəsi" title="Dövlət Gömrük Komitəsi" tabIndex={-1}><img src="/assets/logos/dovlet-gomruk-komitesi.png" alt="Dövlət Gömrük Komitəsi" loading="lazy" decoding="async" /></a>
              <a className="partner-logo" key={`dup-Dövlət Statistika Komitəsi`} href="https://www.stat.gov.az/" target="_blank" rel="noopener noreferrer" aria-label="Dövlət Statistika Komitəsi" title="Dövlət Statistika Komitəsi" tabIndex={-1}><img src="/assets/logos/azstat.png" alt="Dövlət Statistika Komitəsi" loading="lazy" decoding="async" /></a>
              <a className="partner-logo" key={`dup-Əmək və Əhalinin Sosial Müdafiəsi Nazirliyi`} href="https://sosial.gov.az/" target="_blank" rel="noopener noreferrer" aria-label="Əmək və Əhalinin Sosial Müdafiəsi Nazirliyi" title="Əmək və Əhalinin Sosial Müdafiəsi Nazirliyi" tabIndex={-1}><img src="/assets/logos/emek-ve-ehalinin-sosial-mudafiesi.png" alt="Əmək və Əhalinin Sosial Müdafiəsi Nazirliyi" loading="lazy" decoding="async" /></a>
              <a className="partner-logo" key={`dup-Dövlət Xəzinədarlığı Agentliyi`} href="https://dxa.gov.az/" target="_blank" rel="noopener noreferrer" aria-label="Dövlət Xəzinədarlığı Agentliyi" title="Dövlət Xəzinədarlığı Agentliyi" tabIndex={-1}><img src="/assets/logos/dovlet-xezinesi.png" alt="Dövlət Xəzinədarlığı Agentliyi" loading="lazy" decoding="async" /></a>
              <a className="partner-logo" key={`dup-Elektron Hökumət`} href="https://www.e-gov.az/" target="_blank" rel="noopener noreferrer" aria-label="Elektron Hökumət" title="Elektron Hökumət" tabIndex={-1}><img src="/assets/logos/ehok.png" alt="Elektron Hökumət" loading="lazy" decoding="async" /></a>
              <a className="partner-logo" key={`dup-ASAN İmza`} href="https://asanimza.az/" target="_blank" rel="noopener noreferrer" aria-label="ASAN İmza" title="ASAN İmza" tabIndex={-1}><img src="/assets/logos/asan-imza.png" alt="ASAN İmza" loading="lazy" decoding="async" /></a>
              <a className="partner-logo" key={`dup-e-taxes.gov.az`} href="https://e-taxes.gov.az/" target="_blank" rel="noopener noreferrer" aria-label="e-taxes.gov.az" title="e-taxes.gov.az" tabIndex={-1}><img src="/assets/logos/e-taxes.png" alt="e-taxes.gov.az" loading="lazy" decoding="async" /></a>
              <a className="partner-logo" key={`dup-Azərbaycan Respublikası Ticarət Palatası`} href="https://chamber.az/" target="_blank" rel="noopener noreferrer" aria-label="Azərbaycan Respublikası Ticarət Palatası" title="Azərbaycan Respublikası Ticarət Palatası" tabIndex={-1}><img src="/assets/logos/ticaret-palatasi.png" alt="Azərbaycan Respublikası Ticarət Palatası" loading="lazy" decoding="async" /></a>
            </div>
          </div>
        </div>

        <div className="trust">
          <div className="wrap trust-grid">
            <div className="trust-item" data-reveal>
              <div className="trust-num" data-count-to={100} data-count-suffix="+">100+</div>
              <div>
                <strong>Şirkətin etibarlı maliyyə tərəfdaşı</strong>
                <small>Bizneslərin maliyyə işlərində dəstək</small>
              </div>
            </div>
            <div className="trust-item" data-reveal>
              <div className="trust-num" data-count-to={360} data-count-suffix="°">360°</div>
              <div>
                <strong>Kompleks maliyyə yanaşması</strong>
                <small>Mühasibatlıqdan vergi proseslərinədək</small>
              </div>
            </div>
            <div className="trust-item" data-reveal>
              <div className="trust-num" data-count-to={1}>1</div>
              <div>
                <strong>Etibarlı tərəfdaş</strong>
                <small>İşlərinizi vahid ünvandan idarə edin</small>
              </div>
            </div>
          </div>
        </div>

        {/* APPROACH */}
        <section className="approach" id="approach">
          <div className="wrap">
            <div className="section-head" data-reveal>
              <span className="kicker">Yanaşımız</span>
              <h2>Problemləri görmədən əvvəl həll edirik</h2>
              <p>
                Maliyyə işlərinizi bizə həvalə etdikdə təkcə bugünü deyil,
                gələcəyi də nəzərə alırıq.
              </p>
            </div>
            <div className="approach-list">
              {approaches.map((item, index) => (
                <div
                  className="approach-item"
                  key={item.title}
                  data-reveal
                  style={{ transitionDelay: `${index * 120}ms` }}
                >
                  <b
                    data-count-to={index + 1}
                    data-count-prefix="0"
                    data-count-duration={1000 + index * 250}
                  >
                    0{index + 1}
                  </b>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <div className="values-marquee" aria-label="Dəyərlərimiz">
          <div className="values-marquee-track">
            {[0, 1].map((group) => (
              <div
                className="values-marquee-group"
                key={group}
                aria-hidden={group === 1}
              >
                {values.map((value) => (
                  <span key={`${group}-${value}`}>
                    {value}
                    <span className="values-marquee-dot" aria-hidden="true">
                      •
                    </span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        <section className="cta" id="advantages">
          <div className="wrap cta-inner" data-reveal>
            <div className="cta-copy">
              <span className="eyebrow">Bizimlə işləməyin üstünlükləri</span>
              <h2>Bizimlə verginizi düzgün hesablayın, əlavə vergi yükündən uzaq olun!</h2>
              <p>
                Bir vergi səhvi illərlə qazandığınız pul vəsaitini riskə ata bilər.
                Bütün növ vergi risklərindən qorumaq üçün bizimlə əlaqə saxlayın.
              </p>
              <a
                className="btn"
                href="https://wa.me/994105171316"
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp ilə əlaqə
              </a>
            </div>
            <div className="cta-art">
              <Image
                src="/assets/finance-growth.svg"
                alt="Maliyyə göstəricilərinin artışı və planlaması"
                width={620}
                height={360}
                unoptimized
              />
            </div>
          </div>
        </section>

        <Recommendations />

        <section id="contact">
          <div className="wrap contact-grid">
            <div className="contact-info" data-reveal>
              <span className="kicker">Əlaqə</span>
              <h2>Biznesiniz üçün ilk addımı atın.</h2>
              <p>
                Xidmətlərimiz barədə ətraflı məlumat almaq və əməkdaşlıq
                imkanlarını müzakirə etmək üçün bizimlə əlaqə saxlayın.
              </p>
              <div className="contact-box">
                <a className="contact-row" href="tel:+994105171316" data-reveal>
                  <div className="icon"><PhoneIcon /></div>
                  <div>
                    <small>Telefon</small>
                    <strong>+994 10 517 13 16</strong>
                  </div>
                </a>
                <a
                  className="contact-row"
                  data-reveal
                  href="https://wa.me/994105171316"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <div className="icon"><WhatsAppIcon /></div>
                  <div>
                    <small>WhatsApp</small>
                    <strong>Mesaj göndərin</strong>
                  </div>
                </a>
                <div className="contact-row" data-reveal>
                  <div className="icon"><InstagramIcon /></div>
                  <div>
                    <small>Sosial şəbəkə</small>
                    <strong>@maliyyeci.az_</strong>
                  </div>
                </div>
              </div>
            </div>
            <div className="contact-card" data-reveal>
              <h3>Maliyyə işlərinizi birlikdə idarə edək</h3>
              <p>Birbaşa əlaqə üçün aşağıdakı düymədən istifadə edin.</p>
              <div className="contact-actions">
                <a
                  className="btn"
                  href="https://wa.me/994105171316?text=Salam%2C%20Maliyyeci.az%20xidmetleri%20haqqinda%20melumat%20almaq%20isteyirem."
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp-da yazın
                </a>
                <a
                  className="btn"
                  href="https://instagram.com/maliyyeci.az_"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Instagram
                </a>
                <a
                  className="btn"
                  href="https://www.tiktok.com/@maliyyeci.az"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  TikTok
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="footer-marquee" aria-label="Əlaqə məlumatları və sosial hesablar">
          <div className="footer-marquee-track">
            {[0, 1].map((group) => (
              <div
                className="footer-marquee-group"
                key={group}
                aria-hidden={group === 1}
              >
                <span>+994 10 517 13 16</span>
                <span className="footer-marquee-dot">•</span>
                <span>Maliyyəci.az MMC</span>
                <span className="footer-marquee-dot">•</span>
                <span>@maliyyeci.az</span>
                <span className="footer-marquee-dot">•</span>
                <span>@maliyyeci.az_</span>
                <span className="footer-marquee-dot">•</span>
              </div>
            ))}
          </div>
        </div>

        <div className="wrap footer-grid">
          <div className="footer-brand">
            <a className="brand footer-brand-mark" href="#home">
              <span className="brand-mark" aria-hidden="true">
                <Image
                  src="/assets/brand-mark.png"
                  alt=""
                  width={512}
                  height={512}
                  priority
                  unoptimized
                />
              </span>
              <span className="brand-name">Maliyyə<span>çi.az</span></span>
            </a>
            <p>Bütün maliyyə işlərinizdə etibarlı tərəfdaşınız!</p>
          </div>

          <div className="footer-col">
            <h4>Sürətli keçidlər</h4>
            <a href="#home">Ana səhifə</a>
            <a href="#services">Xidmətlər</a>
            <a href="#about">Haqqımızda</a>
            <a href="#recommendations">Rəylər</a>
            <a href="#contact">Əlaqə</a>
          </div>

          <div className="footer-col">
            <h4>Əlaqə məlumatları</h4>
            <a className="footer-contact-line" href="tel:+994105171316">
              <PhoneIcon />
              <span>+994 10 517 13 16</span>
            </a>
            <span className="footer-contact-line">
              <ServiceIcon name="company" size={18} />
              <span>Bakı, Azərbaycan</span>
            </span>
          </div>

          <div className="footer-col">
            <h4>Sosial şəbəkələr</h4>
            <a
              className="footer-contact-line"
              href="https://instagram.com/maliyyeci.az_"
              target="_blank"
              rel="noopener noreferrer"
            >
              <InstagramIcon />
              <span>maliyyeci.az_</span>
            </a>
            <a
              className="footer-contact-line"
              href="https://www.tiktok.com/@maliyyeci.az"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="footer-social-glyph" aria-hidden="true">♪</span>
              <span>@maliyyeci.az</span>
            </a>
            <a
              className="footer-contact-line"
              href="https://wa.me/994105171316"
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>

        <div className="wrap foot">
          <strong>Maliyyəci.az MMC</strong>
          <small>
            © <FooterYear /> Maliyyəci.az. Bütün hüquqlar qorunur.
          </small>
          <small>“Maliyyə dünyasının aydın yolu.”</small>
        </div>
      </footer>
    </>
  );
}
