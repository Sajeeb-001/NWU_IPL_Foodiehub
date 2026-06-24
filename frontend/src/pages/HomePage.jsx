import { dishes } from "../data/foodData";
import { DishCard } from "../components/DishCard";
import { Hero } from "../components/Hero";
import { Services } from "../components/Services";

export function HomePage() {
  return (
    <>
      <Hero />
      <Services />
      <section className="featured">
        <div className="section-title">
          <h2>Featured Dishes</h2>
          <p>Check out our most popular items</p>
        </div>
        <div className="dish-grid">
          {dishes.slice(0, 4).map((dish) => (
            <DishCard dish={dish} key={dish.id} />
          ))}
        </div>
        <a className="menu-btn" href="#/menu">
          View Full Menu
        </a>
      </section>
    </>
  );
}
