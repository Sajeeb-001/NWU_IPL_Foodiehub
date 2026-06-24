import { services } from "../data/foodData";

export function Services() {
  return (
    <section className="services" aria-label="Service highlights">
      <div className="services-grid">
        {services.map(({ icon: Icon, title, text }) => (
          <article className="service-item" key={title}>
            <span className="service-icon">
              <Icon size={24} />
            </span>
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
