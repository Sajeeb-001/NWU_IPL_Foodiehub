import { Star } from "lucide-react";
import { money } from "../utils/format";

function DishImage({ dish }) {
  return (
    <div className="dish-photo">
      <img src={dish.image} alt={dish.name} />
      <span className="rating-pill">
        <Star size={13} fill="#f6c343" strokeWidth={0} />
        {dish.rating}
      </span>
    </div>
  );
}

export function DishCard({ dish, onAddToCart, showButton = false }) {
  return (
    <article className="dish-card">
      <DishImage dish={dish} />
      <div className="dish-info">
        <div>
          <h3>{dish.name}</h3>
          <span>{dish.category}</span>
        </div>
        <p>{money(dish.price)}</p>
      </div>
      {showButton && (
        <button className="add-cart-btn" onClick={() => onAddToCart(dish)}>
          Add to Cart
        </button>
      )}
    </article>
  );
}
