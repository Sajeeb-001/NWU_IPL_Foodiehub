import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div>
          <Logo />
          <p>Your favorite food delivery platform. Order delicious meals from the comfort of your home.</p>
        </div>
        <div>
          <h3>Quick Links</h3>
          <a href="#/">Home</a>
          <a href="#/menu">Menu</a>
          <a href="#/about">About Us</a>
          <a href="#/contact">Contact</a>
        </div>
        <div>
          <h3>Categories</h3>
          <a href="#/menu">Pizza</a>
          <a href="#/menu">Burgers</a>
          <a href="#/menu">Drinks</a>
          <a href="#/menu">Desserts</a>
        </div>
        <div>
          <h3>Contact Us</h3>
          <p>Email: sajeebhowlader230@gmail.com</p>
          <p>Phone: +8801622460357</p>
          <p>Address: Shivbari, Khulna</p>
        </div>
      </div>
      <div className="footer-bottom">(c) 2026 FoodieHub. All rights reserved.</div>
    </footer>
  );
}
