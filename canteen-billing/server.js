const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// Menu and prices are maintained on the server (not trusted from the browser).
const menu = {
  biryani: { name: "Veg biryani", price: 120 },
  dosa: { name: "Masala dosa", price: 60 },
  tea: { name: "Tea", price: 15 }
};

const orders = [];
let nextOrderNumber = 1001;

app.get("/api/menu", (req, res) => {
  res.json(menu);
});

app.post("/api/orders", (req, res) => {
  const { studentName, quantities } = req.body;

  if (!studentName || !studentName.trim()) {
    return res.status(400).json({ message: "Student name is required." });
  }

  if (!quantities || typeof quantities !== "object") {
    return res.status(400).json({ message: "Please provide item quantities." });
  }

  const items = [];
  let subtotal = 0;

  for (const [key, product] of Object.entries(menu)) {
    const quantity = Number(quantities[key] ?? 0);

    if (!Number.isInteger(quantity) || quantity < 0 || quantity > 50) {
      return res.status(400).json({
        message: `Quantity for ${product.name} must be a whole number from 0 to 50.`
      });
    }

    if (quantity > 0) {
      const lineTotal = product.price * quantity;
      items.push({
        name: product.name,
        quantity,
        unitPrice: product.price,
        lineTotal
      });
      subtotal += lineTotal;
    }
  }

  if (items.length === 0) {
    return res.status(400).json({ message: "Select at least one item." });
  }

  const gst = Number((subtotal * 0.05).toFixed(2));
  const total = Number((subtotal + gst).toFixed(2));

  const order = {
    id: `ORD-${nextOrderNumber++}`,
    studentName: studentName.trim(),
    items,
    subtotal: Number(subtotal.toFixed(2)),
    gst,
    total,
    createdAt: new Date().toISOString()
  };

  orders.push(order);
  res.status(201).json({ message: "Order saved", order });
});

app.get("/api/orders", (req, res) => {
  res.json(orders);
});

app.listen(PORT, () => {
  console.log(`Canteen Billing running at http://localhost:${PORT}`);
});
