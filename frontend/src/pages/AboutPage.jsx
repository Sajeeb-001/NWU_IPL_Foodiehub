import { stats } from "../data/foodData";

export function AboutPage() {
  return (
    <section className="about page-section">
      <div className="about-copy">
        <h2>
          About <span>FoodieHub</span>
        </h2>
        <p>
          We are passionate about delivering the best food experience to your
          doorstep. With partnerships with top restaurants and a commitment to
          quality, we ensure every meal is a delightful experience.
        </p>
        <p>
          Our mission is to make great food accessible to everyone, delivered
          fast and fresh.
        </p>
        <a className="outline-btn" href="#/menu">
          Explore Menu
        </a>
      </div>
      <div className="stats-grid" aria-label="FoodieHub statistics">
        {stats.map(([value, label]) => (
          <div className="stat-card" key={label}>
            <strong>{value}</strong>
            <span>{label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
