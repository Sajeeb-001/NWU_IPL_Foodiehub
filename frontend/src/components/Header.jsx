import { ShoppingCart, User } from "lucide-react";
import { navItems } from "../data/foodData";
import { Logo } from "./Logo";

export function Header({ cartCount, route }) {
  return (
    <header className="site-header">
      <div className="header-inner">
        <Logo />
        <nav className="nav-links" aria-label="Primary navigation">
          {navItems.map(([label, href]) => (
            <a className={route === href.slice(1) ? "active" : ""} href={href} key={label}>
              {label}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <a className="cart-button icon-link" href="#/cart" aria-label="Cart">
            <ShoppingCart size={21} />
            {cartCount > 0 && <span>{cartCount}</span>}
          </a>
          <a className="icon-link" href="#/admin" aria-label="Admin panel">
            <User size={19} />
          </a>
        </div>
      </div>
    </header>
  );
}
