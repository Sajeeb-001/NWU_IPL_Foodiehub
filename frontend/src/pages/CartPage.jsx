import { Minus, Plus } from "lucide-react";
import React from "react";
import { createOrder } from "../services/api";
import { money } from "../utils/format";

export function CartPage({ cart, onQuantityChange }) {
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const [formData, setFormData] = React.useState({
    customerName: "",
    phone: "",
    address: "",
    paymentMethod: "Cash on Delivery",
  });
  const [message, setMessage] = React.useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleConfirmOrder = async () => {
    setMessage("");

    if (cart.length === 0) {
      setMessage("Please add food to cart first.");
      return;
    }

    try {
      const response = await createOrder({
        ...formData,
        items: cart.map((item) => ({
          id: item.id,
          name: item.name,
          price: item.price,
          qty: item.qty,
        })),
      });

      setMessage(`${response.message}. Order ID: ${response.data.id}`);
    } catch (error) {
      setMessage(error.message);
    }
  };

  return (
    <section className="page-section checkout">
      <div className="section-title">
        <h2>Confirm Order</h2>
        <p>Review your cart and add delivery details</p>
      </div>
      <div className="checkout-grid">
        <div className="cart-panel">
          <h3>Your Cart</h3>
          {cart.length === 0 ? (
            <p className="empty-cart">Your cart is empty. Add food from the menu.</p>
          ) : (
            cart.map((item) => (
              <div className="cart-item" key={item.id}>
                <div>
                  <strong>{item.name}</strong>
                  <span>{money(item.price)}</span>
                </div>
                <div className="qty-control">
                  <button aria-label="Decrease quantity" onClick={() => onQuantityChange(item.id, -1)}>
                    <Minus size={14} />
                  </button>
                  <span>{item.qty}</span>
                  <button aria-label="Increase quantity" onClick={() => onQuantityChange(item.id, 1)}>
                    <Plus size={14} />
                  </button>
                </div>
              </div>
            ))
          )}
          <div className="cart-total">
            <span>Total</span>
            <strong>{money(total)}</strong>
          </div>
        </div>
        <form className="order-form">
          <input name="customerName" type="text" placeholder="Your name" value={formData.customerName} onChange={handleChange} />
          <input name="phone" type="tel" placeholder="Phone number" value={formData.phone} onChange={handleChange} />
          <textarea name="address" placeholder="Delivery address" rows="4" value={formData.address} onChange={handleChange} />
          <select name="paymentMethod" value={formData.paymentMethod} onChange={handleChange}>
            <option>Cash on Delivery</option>
            <option>Bkash</option>
            <option>Card Payment</option>
          </select>
          <button type="button" className="primary-btn" onClick={handleConfirmOrder}>
            Confirm Order
          </button>
          {message && <p className="form-message">{message}</p>}
        </form>
      </div>
    </section>
  );
}
