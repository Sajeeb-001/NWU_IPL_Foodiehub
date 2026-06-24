import { ClipboardList, Truck, Utensils } from "lucide-react";
import React from "react";
import { sampleOrders } from "../data/foodData";
import { fetchOrders, updateOrderStatus } from "../services/api";
import { money } from "../utils/format";


export function AdminPage() {
  const [orders, setOrders] = React.useState(sampleOrders);

  React.useEffect(() => {
    fetchOrders()
      .then((response) => setOrders(response.data))
      .catch(() => setOrders(sampleOrders));
  }, []);

  const handleStatusUpdate = async (id, status) => {
    try {
      const response = await updateOrderStatus(id, status);
      setOrders((current) =>
        current.map((order) => (order.id === id ? response.data : order))
      );
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <section className="dashboard-section page-section">
      <div className="section-title">
        <h2>Admin Panel</h2>
        <p>Manage menu, orders, and rider assignment</p>
      </div>
      <div className="dashboard-grid">
        <div className="dashboard-card">
          <ClipboardList size={28} />
          <strong>{orders.length}</strong>
          <span>Total Orders</span>
        </div>
        <div className="dashboard-card">
          <Utensils size={28} />
          <strong>18</strong>
          <span>Menu Items</span>
        </div>
        <div className="dashboard-card">
          <Truck size={28} />
          <strong>5</strong>
          <span>Active Riders</span>
        </div>
      </div>
      <div className="order-table">
        {orders.map((order) => (
          <article key={order.id}>
            <div>
              <strong>{order.id}</strong>
              <span>{order.customerName || order.customer} - {order.phone}</span>
            </div>
            <p>{order.address}</p>
            <p>{money(order.total)}</p>

            <button onClick={() => handleStatusUpdate(order.id, "Preparing")}>{order.status}</button>
          </article>
        ))}
      </div>
      <a className="menu-btn panel-link" href="#/rider">
        Rider Panel
      </a>
    </section>
  );
}
