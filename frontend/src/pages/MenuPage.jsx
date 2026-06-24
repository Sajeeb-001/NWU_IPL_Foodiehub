import React from "react";
import { DishCard } from "../components/DishCard";
import { dishes } from "../data/foodData";
import { fetchMenuItems } from "../services/api";

const menuGroups = ["Main Food", "Drinks", "Desserts"];

export function MenuPage({ onAddToCart }) {
  const [activeGroup, setActiveGroup] = React.useState(menuGroups[0]);
  const [menuItems, setMenuItems] = React.useState(() =>
    dishes.filter((dish) => dish.group === menuGroups[0])
  );
  const [isLoading, setIsLoading] = React.useState(false);

  React.useEffect(() => {
    let isMounted = true;
    setIsLoading(true);

    fetchMenuItems(activeGroup)
      .then((response) => {
        if (isMounted) {
          setMenuItems(response.data);
        }
      })
      .catch(() => {
        if (isMounted) {
          setMenuItems(dishes.filter((dish) => dish.group === activeGroup));
        }
      })
      .finally(() => {
        if (isMounted) {
          setIsLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, [activeGroup]);

  return (
    <section className="page-section">
      <div className="section-title">
        <h2>Our Menu</h2>
        <p>Select a category and choose your favorite items</p>
      </div>

      <div className="menu-tabs" aria-label="Menu categories">
        {menuGroups.map((group) => (
          <button
            className={activeGroup === group ? "active" : ""}
            key={group}
            onClick={() => setActiveGroup(group)}
            type="button"
          >
            <span>{group}</span>
            <small>{dishes.filter((dish) => dish.group === group).length} items</small>
          </button>
        ))}
      </div>

      <div className="menu-tab-heading">
        <h3>{activeGroup}</h3>
        <span>{isLoading ? "Loading..." : `${menuItems.length} items available`}</span>
      </div>

      <div className="dish-grid menu-card-grid">
        {menuItems.map((dish) => (
          <DishCard dish={dish} key={dish.id} onAddToCart={onAddToCart} showButton />
        ))}
      </div>
    </section>
  );
}
