import { Utensils } from "lucide-react";

export function Logo() {
  return (
    <a className="logo" href="#/" aria-label="FoodieHub home">
      <span className="logo-mark">
        <Utensils size={19} strokeWidth={2.6} />
      </span>
      <span>FoodieHub</span>
    </a>
  );
}
