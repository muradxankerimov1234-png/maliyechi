import Image from "next/image";
import FooterYear from "./components/FooterYear";
import ServiceCards from "./components/ServiceCards";
import ServiceDetails from "./components/ServiceDetails";
import ScrollEffects from "./components/ScrollEffects";
import NavMenu from "./components/NavMenu";
import {
  PhoneIcon,
  WhatsAppIcon,
  InstagramIcon,
} from "./components/ContactIcons";
import RichText from "./components/RichText";
import { services, aboutContent } from "./data/serviceContent";


const steps = [
  {
    number: 1,
    label: "MÜRACİƏT",
    title: "Bizimlə əlaqə saxlayın",
    text: "Ehtiyaclarınızı bizə bildirin, ilkin məlumatları paylaşın.",
  },
  {
    number: 2,
    label: "PLANLAMA",
    title: "Uyğun həll müəyyən edək",
    text: "Şirkətinizin ehtiyaclarına uyğun xidmət istiqamətləri dəqiqləşdirilsin.",
  },
  {
    number: 3,
    label: "İCRA",
    title: "Prosesi bizə həvalə edin",
    text: "Razılaşdırılmış işlər həyata keçirilsin, siz biznesinizə fokuslanın.",
  },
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
        <section className="hero" id="home">
          <div className="wrap hero-inner">
            <div className="hero-copy" data-reveal>
              <span className="eyebrow">Maliyyəci.az MMC</span>
              <h1>Biznesinizin maliyyə yükünü bizə həvalə edin.</h1>
              <p>
                Mühasibatlıq, vergi və audit xidmətləri ilə maliyyə
                proseslərinizi peşəkar yanaşma əsasında idarə etməyə kömək
                edirik.
              </p>
              <div className="hero-actions">
                <a className="btn" href="#contact">
                  Müraciət et
                </a>
                <a className="btn outline" href="#services">
                  Xidmətlərimiz
                </a>
              </div>
            </div>
            <div className="hero-visual" data-reveal>
              <Image
                src="/assets/finance-hero.svg"
                alt="Maliyyə hesabatları, analitika və artan göstəricilər"
                width={560}
                height={480}
                priority
                unoptimized
              />
            </div>
          </div>
        </section>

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
          </div>
        </section>

        <section id="about">
          <div className="wrap about-grid">
            <div className="about-panel" data-reveal>
              <div className="about-panel-content">
                <span className="eyebrow">Maliyyə dünyasının aydın yolu</span>
                <div className="big" data-count-to={100} data-count-suffix="+">100+</div>
                <p>
                  Şirkətin etibarlı maliyyə tərəfdaşı olmağı hədəfləyən peşəkar
                  xidmət yanaşması.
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
            <div className="about-copy" data-reveal>
              <span className="kicker">Haqqımızda</span>
              <h2>Siz biznesinizə fokuslanın, maliyyə işlərini bizə həvalə edin.</h2>
              <div className="founder">
                <span className="founder-label">Təsisçi</span>
                <strong>İlkin Kazımov</strong>
                <span className="founder-divider" aria-hidden="true"></span>
                <span className="founder-year">2023</span>
              </div>
              <RichText text={aboutContent} className="about-text" />
              <ul className="checks">
                {checks.map((item, index) => (
                  <li
                    key={item}
                    data-reveal
                    style={{ transitionDelay: `${index * 70}ms` }}
                  >
                    {item}
                  </li>
                ))}
              </ul>
              <a className="btn" href="#contact">
                Əməkdaşlığa başla
              </a>
            </div>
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

        <section className="process">
          <div className="wrap">
            <div className="section-head" data-reveal>
              <span className="kicker">Əməkdaşlıq prosesi</span>
              <h2>Bizimlə işləmək rahatdır</h2>
              <p>Müraciətdən xidmətin təşkili və proseslərin izlənməsinədək.</p>
            </div>
            <div className="steps">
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
          </div>
        </section>

        <section className="cta">
          <div className="wrap cta-inner" data-reveal>
            <div className="cta-copy">
              <span className="eyebrow">Maliyyəci.az MMC</span>
              <h2>Bütün işi bizə həvalə edin. Sadəcə izləyin.</h2>
              <p>
                Mühasibatlıq və vergi işlərinizdə etibarlı tərəfdaş axtarırsınız?
                Bizimlə əlaqə saxlayın.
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
