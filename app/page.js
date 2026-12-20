import Image from "next/image";
import FooterYear from "./components/FooterYear";
import ServiceCards from "./components/ServiceCards";

const services = [
  {
    icon: "▤",
    title: "Mühasibatlıq xidmətləri",
    text: "Mühasibat uçotunun təşkili və aparılması, ilkin sənədlərin işlənməsi və maliyyə hesabatlarının hazırlanması.",
    points: [
      "Mühasibat uçotunun qurulması və gündəlik aparılması.",
      "İlkin mühasibat sənədlərinin hazırlanması, yoxlanılması və işlənməsi.",
      "Gəlir və xərclərin qeydiyyatının aparılması və nəzarətdə saxlanılması.",
      "Vergi bəyannamələrinin hazırlanması və təqdim edilməsi.",
      "Əməkhaqqının hesablanması və işçilərlə bağlı mühasibat əməliyyatlarının aparılması.",
      "Bank əməliyyatlarının və kassa hərəkətlərinin uçotunun aparılması.",
      "Debitor və kreditor borclarının izlənilməsi.",
      "Aylıq, rüblük və illik maliyyə hesabatlarının hazırlanması.",
      "Vergi öhdəliklərinin hesablanması və vergi məsələləri üzrə dəstək.",
      "Mühasibatlıq sənədlərinin qaydaya salınması və maliyyə vəziyyətinin təhlili.",
    ],
    offer:
      "Mühasibatlıq işlərinin tam və ya qismən tərəfimizdən həyata keçirilməsini təmin edirik. Biznesinizin fəaliyyət xüsusiyyətlərinə uyğun mühasibat xidmətləri təqdim edir, maliyyə sənədlərinin düzgün aparılmasına, hesabatların vaxtında hazırlanmasına və maliyyə öhdəliklərinin nəzarətdə saxlanılmasına kömək edirik. Məqsədimiz sahibkarların mühasibatlıq və sənədləşmə işlərinə sərf etdiyi vaxtı azaltmaq, maliyyə proseslərini daha sistemli və şəffaf şəkildə idarə etmələrinə dəstək olmaqdır.",
  },
  {
    icon: "₼",
    title: "Vergi bəyannamələri",
    text: "Vergi bəyannamələrinin hazırlanması, yoxlanılması və müvafiq qaydada təqdim olunması.",
    intro:
      "Fiziki və hüquqi şəxslər üçün vergi bəyannamələrinin düzgün hazırlanması, yoxlanılması və qanunvericiliyin tələblərinə uyğun şəkildə müvafiq dövlət orqanlarına təqdim olunması xidmətlərini həyata keçiririk. Vergi öhdəliklərinin düzgün müəyyənləşdirilməsi, hesabatların vaxtında təqdim edilməsi və mümkün uyğunsuzluqların qarşısının alınması istiqamətində peşəkar dəstək göstəririk.",
    points: [
      "Sadələşdirilmiş vergi bəyannamələrinin hazırlanması və təqdim edilməsi.",
      "Mənfəət və gəlir vergisi bəyannamələrinin hazırlanması.",
      "ƏDV bəyannamələrinin hazırlanması və yoxlanılması.",
      "Ödəmə mənbəyində tutulan vergi üzrə hesabatların hazırlanması.",
      "Məcburi dövlət sosial sığorta və işsizlikdən sığorta hesabatlarının hazırlanması.",
      "Vergi hesabatlarının yoxlanılması və səhvlərin müəyyən edilməsi.",
      "Əvvəlki dövrlər üzrə bəyannamələrin dəqiqləşdirilməsi.",
      "Vergi borclarının və öhdəliklərinin yoxlanılması.",
      "Vergi hesabatlarının elektron qaydada təqdim olunması.",
      "Vergi məsələləri ilə bağlı məsləhət və konsultasiya xidmətləri.",
    ],
    offer:
      "Vergi hesabatlarınızın düzgün və vaxtında hazırlanmasını təmin edir, fəaliyyət növünüzə və vergi rejiminizə uyğun hesabatların tərtibində sizə kömək edirik. Sənədlərin yoxlanılması, vergi öhdəliklərinin hesablanması və hesabatların təqdim edilməsi prosesini sizin üçün daha rahat və sistemli hala gətiririk. Məqsədimiz vergi öhdəliklərinizi düzgün idarə etməyinizə, vaxt itkisini azaltmağınıza və maliyyə intizamınızı qorumağınıza dəstək olmaqdır.",
  },
  {
    icon: "%",
    title: "Dividend vergisi",
    text: "Dividend ödənişləri ilə bağlı vergi öhdəliklərinin hesablanması və sənədləşmə prosesinə dəstək.",
    intro:
      "Şirkət və müəssisələrin təsisçilərinə və səhmdarlarına dividend ödənişləri zamanı yaranan vergi öhdəliklərinin düzgün hesablanması, müvafiq sənədlərin hazırlanması və ödəniş prosesinin qanunvericiliyə uyğun həyata keçirilməsi istiqamətində mühasibatlıq dəstəyi göstəririk. Dividend bölgüsü zamanı vergi tələblərinin nəzərə alınması, hesablamaların düzgün aparılması və müvafiq hesabatların hazırlanmasını təmin edirik.",
    points: [
      "Dividend ödənişləri üzrə vergi öhdəliklərinin müəyyən edilməsi.",
      "Dividend məbləğinə uyğun vergi hesablamalarının aparılması.",
      "Təsisçilər və səhmdarlar arasında dividend bölgüsünün sənədləşdirilməsi.",
      "Dividend ödənişləri ilə bağlı qərar və protokolların hazırlanmasına dəstək.",
      "Dividend vergisinin hesablanması və ödəniş məbləğinin müəyyənləşdirilməsi.",
      "Dividend ödənişləri üzrə müvafiq vergi bəyannamələrinin hazırlanması.",
      "Verginin qanunvericilikdə nəzərdə tutulmuş qaydada bəyan edilməsi və ödənilməsinə dəstək.",
      "Əvvəlki dövrlər üzrə dividend əməliyyatlarının yoxlanılması.",
      "Dividend vergisi ilə bağlı məsləhət və konsultasiya xidmətləri.",
    ],
    offer:
      "Dividend ödənişlərinin planlaşdırılmasından başlayaraq vergi hesablamalarının aparılması və sənədləşmə prosesinin tamamlanmasına qədər sizə dəstək göstəririk. Şirkətinizin hüquqi statusunu, fəaliyyət xüsusiyyətlərini və tətbiq olunan vergi rejimini nəzərə alaraq dividend əməliyyatlarının düzgün rəsmiləşdirilməsinə kömək edirik. Məqsədimiz dividend ödənişləri zamanı yaranan vergi öhdəliklərinin düzgün idarə olunmasını, sənədləşmə prosesinin şəffaf aparılmasını və qanunvericiliyin tələblərinə riayət edilməsini təmin etməkdir.",
  },
  {
    icon: "⌁",
    title: "Vergi öhdəlikləri",
    text: "Vergi hesablamaları, vergi uçotu və digər vergi məsələlərinin həlli üzrə dəstək.",
    intro:
      "Fiziki və hüquqi şəxslərin vergi öhdəliklərinin düzgün müəyyənləşdirilməsi, hesablanması və vaxtında yerinə yetirilməsi istiqamətində kompleks xidmətlər təqdim edirik. Fəaliyyətinizin xüsusiyyətlərinə və tətbiq olunan vergi rejiminə uyğun olaraq vergi uçotunun aparılmasına, ödənişlərin hesablanmasına və vergi məsələlərinin həllinə dəstək göstəririk.",
    points: [
      "Müəssisə və fərdi sahibkarlar üzrə vergi öhdəliklərinin müəyyən edilməsi.",
      "Vergi məbləğlərinin qanunvericiliyə uyğun hesablanması.",
      "Vergi uçotunun təşkili və aparılması.",
      "Sadələşdirilmiş vergi, mənfəət vergisi və gəlir vergisi üzrə hesablamalar.",
      "Əlavə dəyər vergisi (ƏDV) üzrə öhdəliklərin hesablanması.",
      "Əməkhaqqı və digər ödənişlər üzrə vergi və sığorta tutulmalarının hesablanması.",
      "Vergi borclarının və artıq ödənilmiş məbləğlərin yoxlanılması.",
      "Vergi ödənişlərinin müddətlərinə nəzarət.",
      "Vergi orqanlarından daxil olan bildiriş və sorğuların araşdırılması.",
      "Vergi risklərinin və mümkün uyğunsuzluqların müəyyən edilməsi.",
      "Vergi məsələləri üzrə məsləhət və konsultasiya xidmətləri.",
    ],
    offer:
      "Vergi öhdəliklərinizin müəyyənləşdirilməsi, hesablanması və idarə olunması prosesində sizə dəstək oluruq. Mövcud vergi vəziyyətinizi təhlil edir, yaranmış problemlərin həlli üçün uyğun yanaşma müəyyənləşdirir və müvafiq sənədləşmə işlərini həyata keçiririk. Məqsədimiz vergi öhdəliklərinizin düzgün və vaxtında yerinə yetirilməsinə kömək etmək, əlavə maliyyə risklərinin qarşısını almaq və biznesinizin vergi uçotunu sistemli şəkildə təşkil etməkdir.",
  },
  {
    icon: "✓",
    title: "Audit xidmətləri",
    text: "Maliyyə məlumatlarının və mühasibat sənədlərinin yoxlanılması üzrə audit xidmətləri.",
    intro:
      "Müəssisə və təşkilatların maliyyə məlumatlarının, mühasibat uçotunun və ilkin sənədlərinin yoxlanılması, maliyyə əməliyyatlarının təhlili və mövcud uyğunsuzluqların müəyyən edilməsi üzrə audit xidmətləri təqdim edirik. Audit prosesi vasitəsilə müəssisənin maliyyə vəziyyətini qiymətləndirir, mühasibat uçotunun düzgün aparılmasını yoxlayır və maliyyə hesabatlarının etibarlılığının müəyyənləşdirilməsinə dəstək göstəririk.",
    points: [
      "Mühasibat sənədlərinin və maliyyə məlumatlarının yoxlanılması.",
      "Gəlir və xərclərin uçotunun təhlili.",
      "Bank hesabları və kassa əməliyyatlarının yoxlanılması.",
      "İlkin sənədlərin düzgünlüyünün və uyğunluğunun araşdırılması.",
      "Vergi uçotu və vergi hesabatlarının yoxlanılması.",
      "Əməkhaqqı və digər ödənişlərin hesablanmasının yoxlanılması.",
      "Debitor və kreditor borclarının təhlili.",
      "Maliyyə hesabatlarının düzgünlüyünün qiymətləndirilməsi.",
      "Mühasibat uçotunda mövcud səhv və uyğunsuzluqların aşkarlanması.",
      "Maliyyə risklərinin müəyyən edilməsi və onların azaldılması üzrə tövsiyələr.",
      "Audit nəticələri əsasında rəy və hesabatların hazırlanması.",
    ],
    offer:
      "Müəssisənizin maliyyə və mühasibatlıq fəaliyyətini ətraflı araşdırır, sənədlərdə və hesabatlarda mövcud ola biləcək səhvləri və uyğunsuzluqları müəyyən edirik. Yoxlamanın nəticələrinə əsasən maliyyə proseslərinin təkmilləşdirilməsi, uçot sisteminin düzgün qurulması və risklərin azaldılması üçün tövsiyələr təqdim edirik. Məqsədimiz müəssisənizin maliyyə fəaliyyətində şəffaflığı artırmaq, hesabatlılığın düzgünlüyünü qiymətləndirmək və etibarlı maliyyə idarəçiliyinə dəstək olmaqdır.",
  },
  {
    icon: "▣",
    title: "Maliyyə məsləhətləri",
    text: "Maliyyə proseslərinin təkmilləşdirilməsi və biznes qərarları üçün məsləhət dəstəyi.",
    intro:
      "Müəssisə və sahibkarların maliyyə fəaliyyətinin daha səmərəli təşkili, gəlir və xərclərin düzgün idarə olunması, maliyyə risklərinin qiymətləndirilməsi və biznes qərarlarının daha düzgün verilməsi istiqamətində peşəkar məsləhət xidmətləri təqdim edirik. Biznesinizin mövcud maliyyə vəziyyətini təhlil edir, fəaliyyətinizin xüsusiyyətlərinə uyğun həll yolları təklif edir və maliyyə proseslərinin təkmilləşdirilməsinə dəstək göstəririk.",
    points: [
      "Müəssisənin maliyyə vəziyyətinin təhlili və qiymətləndirilməsi.",
      "Gəlir və xərclərin optimallaşdırılması üzrə məsləhətlər.",
      "Aylıq və illik maliyyə planlarının hazırlanması.",
      "Büdcənin tərtib edilməsi və büdcəyə nəzarət.",
      "Pul vəsaitlərinin hərəkətinin (Cash Flow) təhlili.",
      "Biznes xərclərinin idarə olunması və optimallaşdırılması.",
      "Mənfəətlilik və rentabellik göstəricilərinin hesablanması.",
      "Maliyyə risklərinin müəyyən edilməsi və qiymətləndirilməsi.",
      "İnvestisiya və biznes layihələrinin maliyyə baxımından təhlili.",
      "Biznesin genişləndirilməsi və inkişafı üçün maliyyə tövsiyələri.",
      "Maliyyə hesabatlarının təhlili və nəticələrin izahı.",
      "Sahibkarlar üçün maliyyə və idarəetmə üzrə konsultasiya xidmətləri.",
    ],
    offer:
      "Biznesinizin maliyyə göstəricilərini təhlil edərək mövcud vəziyyəti daha aydın görməyinizə və düzgün maliyyə qərarları verməyinizə dəstək oluruq. Fəaliyyətinizə uyğun praktik tövsiyələr təqdim edir, maliyyə planlamasını gücləndirir və resurslarınızdan daha səmərəli istifadə etməyiniz üçün yol xəritəsi hazırlayırıq.",
  },
];

const steps = [
  {
    number: "01 / MÜRACİƏT",
    title: "Bizimlə əlaqə saxlayın",
    text: "Ehtiyaclarınızı bizə bildirin, ilkin məlumatları paylaşın.",
  },
  {
    number: "02 / PLANLAMA",
    title: "Uyğun həll müəyyən edək",
    text: "Şirkətinizin ehtiyaclarına uyğun xidmət istiqamətləri dəqiqləşdirilsin.",
  },
  {
    number: "03 / İCRA",
    title: "Prosesi bizə həvalə edin",
    text: "Razılaşdırılmış işlər həyata keçirilsin, siz biznesinizə fokuslanın.",
  },
];

const checks = [
  "Mühasibatlıq və maliyyə uçotu",
  "Vergi bəyannamələri və vergi öhdəlikləri",
  "Dividend vergisi üzrə dəstək",
  "Audit və maliyyə məsləhətləri",
];

export default function Home() {
  return (
    <>
      <header className="site-header">
        <div className="wrap nav">
          <a className="brand" href="#home">
            <Image
              src="/assets/logo.webp"
              alt="Maliyyəci.az loqosu"
              width={64}
              height={64}
              priority
            />
            <span>Maliyyəci.az</span>
          </a>
          <nav className="main-nav" aria-label="Əsas menyu">
            <a href="#home">Ana səhifə</a>
            <a href="#services">Xidmətlər</a>
            <a href="#about">Haqqımızda</a>
            <a href="#contact">Əlaqə</a>
          </nav>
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
            <div>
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
            <div className="hero-art">
              <Image
                src="/assets/logo.webp"
                alt="Maliyyəci.az — Maliyyə dünyasının aydın yolu"
                width={390}
                height={390}
                priority
              />
            </div>
          </div>
        </section>

        <div className="trust">
          <div className="wrap trust-grid">
            <div className="trust-item">
              <div className="trust-num">100+</div>
              <div>
                <strong>Şirkətin etibarlı maliyyə tərəfdaşı</strong>
                <small>Bizneslərin maliyyə işlərində dəstək</small>
              </div>
            </div>
            <div className="trust-item">
              <div className="trust-num">360°</div>
              <div>
                <strong>Kompleks maliyyə yanaşması</strong>
                <small>Mühasibatlıqdan vergi proseslərinədək</small>
              </div>
            </div>
            <div className="trust-item">
              <div className="trust-num">1</div>
              <div>
                <strong>Etibarlı tərəfdaş</strong>
                <small>İşlərinizi vahid ünvandan idarə edin</small>
              </div>
            </div>
          </div>
        </div>

        <section className="services" id="services">
          <div className="wrap">
            <div className="section-head">
              <span className="kicker">Xidmətlərimiz</span>
              <h2>Maliyyə və vergi işləriniz üçün kompleks həllər</h2>
              <p>
                Biznesinizin gündəlik maliyyə və hesabat ehtiyacları üçün
                peşəkar xidmətlər.
              </p>
            </div>
            <ServiceCards services={services} />
          </div>
        </section>

        <section id="about">
          <div className="wrap about-grid">
            <div className="about-panel">
              <div>
                <span className="eyebrow">Maliyyə dünyasının aydın yolu</span>
                <div className="big">100+</div>
                <p>
                  Şirkətin etibarlı maliyyə tərəfdaşı olmağı hədəfləyən peşəkar
                  xidmət yanaşması.
                </p>
              </div>
              <strong>Maliyyəci.az MMC</strong>
            </div>
            <div className="about-copy">
              <span className="kicker">Haqqımızda</span>
              <h2>Siz biznesinizə fokuslanın, maliyyə işlərini bizə həvalə edin.</h2>
              <p>
                Maliyyəci.az MMC şirkətlərin mühasibatlıq, vergi və audit
                ehtiyacları üzrə xidmət göstərir. Məqsədimiz maliyyə
                proseslərini daha aydın, sistemli və rahat idarə etməyinizə
                dəstək olmaqdır.
              </p>
              <ul className="checks">
                {checks.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <a className="btn" href="#contact">
                Əməkdaşlığa başla
              </a>
            </div>
          </div>
        </section>

        <section className="process">
          <div className="wrap">
            <div className="section-head">
              <span className="kicker">Əməkdaşlıq prosesi</span>
              <h2>Bizimlə işləmək rahatdır</h2>
              <p>Müraciətdən xidmətin təşkili və proseslərin izlənməsinədək.</p>
            </div>
            <div className="steps">
              {steps.map((step) => (
                <div className="step" key={step.number}>
                  <b>{step.number}</b>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="cta">
          <div className="wrap">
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
        </section>

        <section id="contact">
          <div className="wrap contact-grid">
            <div className="contact-info">
              <span className="kicker">Əlaqə</span>
              <h2>Biznesiniz üçün ilk addımı atın.</h2>
              <p>
                Xidmətlərimiz barədə ətraflı məlumat almaq və əməkdaşlıq
                imkanlarını müzakirə etmək üçün bizimlə əlaqə saxlayın.
              </p>
              <div className="contact-box">
                <a className="contact-row" href="tel:+994105171316">
                  <div className="icon">☎</div>
                  <div>
                    <small>Telefon</small>
                    <strong>+994 10 517 13 16</strong>
                  </div>
                </a>
                <a
                  className="contact-row"
                  href="https://wa.me/994105171316"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <div className="icon">◉</div>
                  <div>
                    <small>WhatsApp</small>
                    <strong>Mesaj göndərin</strong>
                  </div>
                </a>
                <div className="contact-row">
                  <div className="icon">◎</div>
                  <div>
                    <small>Sosial şəbəkə</small>
                    <strong>@maliyyeci.az_</strong>
                  </div>
                </div>
              </div>
            </div>
            <div className="contact-card">
              <h3>Maliyyə işlərinizi birlikdə idarə edək</h3>
              <p>Birbaşa əlaqə üçün aşağıdakı düymədən istifadə edin.</p>
              <a
                className="btn"
                style={{ width: "100%" }}
                href="https://wa.me/994105171316?text=Salam%2C%20Maliyyeci.az%20xidmetleri%20haqqinda%20melumat%20almaq%20isteyirem."
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp-da yazın
              </a>
              <div className="social">
                <a
                  href="https://instagram.com/maliyyeci.az_"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Instagram
                </a>
                <a
                  href="https://www.tiktok.com/@maliyyeci.az_"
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
