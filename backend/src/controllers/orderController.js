const orders = require("../data/orders");

function calculateTotal(items) {
  return items.reduce((sum, item) => sum + Number(item.price) * Number(item.qty), 0);
}

function getOrders(req, res) {
  res.json({
    count: orders.length,
    data: orders,
  });
}

function createOrder(req, res) {
  const { customerName, phone, address, paymentMethod, items } = req.body;

  if (!customerName || !phone || !address || !items || items.length === 0) {
    return res.status(400).json({
      message: "Customer name, phone, address, and items are required",
    });
  }

  const order = {
    id: `FH-${Date.now().toString().slice(-6)}`,
    customerName,
    phone,
    address,
    paymentMethod: paymentMethod || "Cash on Delivery",
    items,
    total: Number(calculateTotal(items).toFixed(2)),
    status: "Pending",
    riderStatus: "Not assigned",
    createdAt: new Date().toISOString(),
  };

  orders.unshift(order);

  res.status(201).json({
    message: "Order confirmed successfully",
    data: order,
  });
}

function updateOrderStatus(req, res) {
  const { id } = req.params;
  const { status } = req.body;
  const order = orders.find((item) => item.id === id);

  if (!order) {
    return res.status(404).json({
      message: "Order not found",
    });
  }

  if (!status) {
    return res.status(400).json({
      message: "Status is required",
    });
  }

  order.status = status;

  res.json({
    message: "Order status updated",
    data: order,
  });
}

module.exports = {
  createOrder,
  getOrders,
  updateOrderStatus,
};
