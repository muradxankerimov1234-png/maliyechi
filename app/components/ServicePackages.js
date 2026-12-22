import { servicePackages } from "../data/servicePackages";

export default function ServicePackages() {
  return (
    <div className="service-packages" aria-label="Göstərdiyimiz xidmətlər">
      <div className="section-head" data-reveal>
        <span className="kicker">Xidmət paketlərimiz</span>
        <h2>Hansı işləri görürük?</h2>
        <p>
          Hər istiqamət üzrə göstərdiyimiz xidmətlərin ətraflı siyahısı —
          broşürlərimizdəki məlumatlar bir yerdə.
        </p>
      </div>

      <div className="pkg-grid">
        {servicePackages.map((item) => (
          <article className="pkg-card" key={item.title}>
            <div className="pkg-top">
              <span className="pkg-icon" aria-hidden="true">
                {item.icon}
              </span>
              <span className="pkg-tag">{item.tag}</span>
            </div>
            <h3>{item.title}</h3>
            <p className="pkg-intro">{item.intro}</p>
            <ul className="pkg-list">
              {item.items.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
            <p className="pkg-slogan">{item.slogan}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
