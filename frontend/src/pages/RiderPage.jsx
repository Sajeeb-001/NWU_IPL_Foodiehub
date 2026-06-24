import React from "react";
import { sampleOrders } from "../data/foodData";
import { fetchRiderOrders, updateRiderStatus } from "../services/api";

export function RiderPage() {
  const [orders, setOrders] = React.useState(sampleOrders);

  React.useEffect(() => {
    fetchRiderOrders()
      .then((response) => setOrders(response.data))
      .catch(() => setOrders(sampleOrders));
  }, []);

  const handleRiderStatus = async (id, riderStatus) => {
    try {
      const response = await updateRiderStatus(id, riderStatus);
      setOrders((current) =>
        current.map((order) => (order.id === id ? response.data : order))
      );
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <section className="dashboard-section rider-section page-section">
      <div className="section-title">
        <h2>Rider Panel</h2>
        <p>Track assigned delivery orders</p>
      </div>
      <div className="rider-list">
        {orders.map((order) => (
          <article className="rider-card" key={order.id}>
            <div>
              <strong>{order.id}</strong>
              <span>{order.riderStatus || order.status}</span>
            </div>
            <h3>{order.customerName || order.customer}</h3>
            <p>{order.phone}</p>
            <p>{order.address}</p>
            <div className="rider-actions">
              <button onClick={() => handleRiderStatus(order.id, "Picked Up")}>Picked Up</button>
              <button onClick={() => handleRiderStatus(order.id, "Delivered")}>Delivered</button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
