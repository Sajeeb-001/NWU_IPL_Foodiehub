import React from "react";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { useRoute } from "./hooks/useRoute";
import { AboutPage } from "./pages/AboutPage";
import { AdminPage } from "./pages/AdminPage";
import { CartPage } from "./pages/CartPage";
import { ContactPage } from "./pages/ContactPage";
import { HomePage } from "./pages/HomePage";
import { MenuPage } from "./pages/MenuPage";
import { RiderPage } from "./pages/RiderPage";

export function App() {
  const route = useRoute();
  const [cart, setCart] = React.useState([]);

  const addToCart = (dish) => {
    setCart((items) => {
      const existing = items.find((item) => item.id === dish.id);

      if (existing) {
        return items.map((item) =>
          item.id === dish.id ? { ...item, qty: item.qty + 1 } : item
        );
      }

      return [...items, { ...dish, qty: 1 }];
    });

    window.location.hash = "/cart";
  };

  const changeQuantity = (id, amount) => {
    setCart((items) =>
      items
        .map((item) => (item.id === id ? { ...item, qty: item.qty + amount } : item))
        .filter((item) => item.qty > 0)
    );
  };

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <>
      <Header cartCount={cartCount} route={route} />
      <main>
        {route === "/" && <HomePage />}
        {route === "/menu" && <MenuPage onAddToCart={addToCart} />}
        {route === "/cart" && <CartPage cart={cart} onQuantityChange={changeQuantity} />}
        {route === "/about" && <AboutPage />}
        {route === "/contact" && <ContactPage />}
        {route === "/admin" && <AdminPage />}
        {route === "/rider" && <RiderPage />}
      </main>
      <Footer />
    </>
  );
}
