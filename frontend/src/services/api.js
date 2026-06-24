const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
    ...options,
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Something went wrong");
  }

  return data;
}

export function fetchMenuItems(group) {
  const query = group ? `?group=${encodeURIComponent(group)}` : "";
  return request(`/menu${query}`);
}

export function createOrder(orderData) {
  return request("/orders", {
    method: "POST",
    body: JSON.stringify(orderData),
  });
}

export function fetchOrders() {
  return request("/orders");
}

export function updateOrderStatus(id, status) {
  return request(`/orders/${id}/status`, {
    method: "PATCH",
    body: JSON.stringify({ status }),
  });
}

export function fetchRiderOrders() {
  return request("/rider/orders");
}

export function updateRiderStatus(id, riderStatus) {
  return request(`/rider/orders/${id}/status`, {
    method: "PATCH",
    body: JSON.stringify({ riderStatus }),
  });
}
