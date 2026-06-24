const orders = [
  {
    id: "FH-1024",
    customerName: "Rahim Ahmed",
    phone: "+8801622460357",
    address: "Shivbari, Khulna",
    paymentMethod: "Cash on Delivery",
    items: [
      { id: 1, name: "Classic Burger", price: 200, qty: 1 },
      { id: 5, name: "Orange Juice", price: 120, qty: 1 },
    ],
    total: 320,
    status: "Preparing",
    riderStatus: "Waiting for pickup",
    createdAt: new Date().toISOString(),
  },
];

module.exports = orders;
