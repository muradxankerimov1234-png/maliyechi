import Image from "next/image";
import FooterYear from "./components/FooterYear";
import ServiceCards from "./components/ServiceCards";
import ServiceDetails from "./components/ServiceDetails";
import ServicePackages from "./components/ServicePackages";
import ScrollEffects from "./components/ScrollEffects";
import NavMenu from "./components/NavMenu";
import {
  PhoneIcon,
  WhatsAppIcon,
  InstagramIcon,
} from "./components/ContactIcons";
import RichText from "./components/RichText";
import Recommendations from "./components/Recommendations";
import IntroOverlay from "./components/IntroOverlay";
import { services, aboutContent } from "./data/serviceContent";


const steps = [
  { number: 1, label: "MÜRACİƏT", title: "Müraciət edin", text: "Biz sizi dinləyək!" },
  { number: 2, label: "TƏHLİL", title: "Təhlil edək", text: "Vergi risklərinizi müəyyənləşdirək!" },
  { number: 3, label: "HƏLL", title: "Həll təklif edək", text: "Sizə uyğun vergi strategiyası hazırlayaq!" },
  { number: 4, label: "ƏMƏKDAŞLIQ", title: "Əməkdaşlığa başlayaq", text: "Rəsmi və şəffaf xidmət göstərək!" },
  { number: 5, label: "NƏTİCƏ", title: "Biz idarə edək", text: "Siz biznesinizin inkişafına fokuslanın!" },
]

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
  "Mühasibatlıq və maliyyə uçotu",
  "Vergi bəyannamələri və vergi öhdəlikləri",
  "Dividend vergisi üzrə dəstək",
  "Audit və maliyyə məsləhətləri",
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
        <div className="wrap nav">
          <a className="brand" href="#home">
            <span>Maliyyəci.az</span>
          </a>
          <NavMenu services={services} />
          <a
            className="btn"
            href="https://wa.me/994105171316"
            target="_blank"
            rel="noopener noreferrer"
          >
            Bizimlə əlaqə
          </a>
        </div>
      </header>

      <main>
        <section className="hero hero-about" id="home">
          <div className="wrap about-grid">
            <div className="about-left">
              <div className="about-panel" data-reveal>
                <div className="about-panel-content">
                  <span className="eyebrow">Maliyyə dünyasının aydın yolu</span>
                  <div className="big" data-count-to={100} data-count-suffix="+">100+</div>
                  <p>
                    Şirkətin etibarlı vergi və mühasibatlıq tərəfdaşı olmağı hədəfləyən
                    peşəkar xidmət yanaşması.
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
              <div className="about-logo-card" data-reveal>
                <Image
                  src="/assets/brand/hero-bg-logo.jpg"
                  alt="Maliyyəci.az MMC loqosu"
                  width={1280}
                  height={896}
                  unoptimized
                />
              </div>
            </div>
            <div className="about-copy" data-reveal>
              <span className="kicker">Ana səhifə / Haqqımızda</span>
              <h1 className="about-home-title">Siz biznesinizə fokuslanın, vergi və mühasibatlıq işlərini bizə həvalə edin.</h1>
              <div className="founder">
                <span className="founder-label">Təsisçi</span>
                <strong>İlkin Kazımov</strong>
                <span className="founder-divider" aria-hidden="true"></span>
                <span className="founder-year">2023</span>
              </div>
              <RichText text={aboutContent} className="about-text" />
              <div className="hero-actions">
                <a className="btn" href="#contact">
                  Müraciət et
                </a>
                <a className="btn outline" href="#services">
                  Xidmətlərimiz
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="process">
          <div className="wrap">
            <div className="section-head" data-reveal>
              <span className="kicker">Əməkdaşlıq prosesi</span>
              <h2>Bizimlə əməkdaşlıq necə başlayır?</h2>
              <p>Müraciətdən nəticəyədək sadə və şəffaf yol.</p>
            </div>
            <div className="steps steps-5">
              {steps.map((step, index) => (
                <div
                  className="step"
                  key={step.label}
                  data-reveal
                  style={{ transitionDelay: `${index * 90}ms` }}
                >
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
            <p className="process-slogan" data-reveal>
              <strong>Maliyyəçi.az – Vergi yükünüzü azaldın, qazancınızı qoruyun!</strong>
            </p>
          </div>
        </section>

        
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

        <section className="services" id="services">
          <div className="wrap">
            <div className="section-head" data-reveal>
              <span className="kicker">Xidmətlərimiz</span>
              <h2>Maliyyə və vergi işləriniz üçün kompleks həllər</h2>
              <p>
                Biznesinizin gündəlik maliyyə və hesabat ehtiyacları üçün
                peşəkar xidmətlər.
              </p>
            </div>
            <ServiceCards services={services} />
            <ServiceDetails />
            <ServicePackages />
          </div>
        </section>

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
        <div className="wrap foot" data-reveal>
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
