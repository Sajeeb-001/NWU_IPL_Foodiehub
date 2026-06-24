const orders = require("../data/orders");

function getRiderOrders(req, res) {
  res.json({
    count: orders.length,
    data: orders,
  });
}

function updateRiderStatus(req, res) {
  const { id } = req.params;
  const { riderStatus } = req.body;
  const order = orders.find((item) => item.id === id);

  if (!order) {
    return res.status(404).json({
      message: "Order not found",
    });
  }

  if (!riderStatus) {
    return res.status(400).json({
      message: "Rider status is required",
    });
  }

  order.riderStatus = riderStatus;

  if (riderStatus === "Delivered") {
    order.status = "Delivered";
  }

  res.json({
    message: "Rider status updated",
    data: order,
  });
}

module.exports = {
  getRiderOrders,
  updateRiderStatus,
};
