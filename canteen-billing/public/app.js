const form = document.getElementById("orderForm");
const output = document.getElementById("billOutput");
const errorBox = document.getElementById("error");

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  errorBox.textContent = "";

  const payload = {
    studentName: document.getElementById("studentName").value,
    quantities: {
      biryani: Number(document.getElementById("biryani").value),
      dosa: Number(document.getElementById("dosa").value),
      tea: Number(document.getElementById("tea").value)
    }
  };

  try {
    const response = await fetch("/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    const data = await response.json();

    if (!response.ok) throw new Error(data.message || "Unable to generate bill.");

    renderBill(data.order);
  } catch (error) {
    errorBox.textContent = error.message;
  }
});

function money(value) {
  return `₹${Number(value).toFixed(2)}`;
}

function renderBill(order) {
  const itemRows = order.items.map(item => `
    <div class="bill-line">
      <span>${item.name} × ${item.quantity}</span>
      <span>${money(item.lineTotal)}</span>
    </div>
  `).join("");

  output.innerHTML = `
    <div class="bill-title">Bill ${order.id}</div>
    <div class="student">${escapeHtml(order.studentName)}</div>
    ${itemRows}
    <div class="summary">
      <div class="summary-line"><span>Subtotal</span><span>${money(order.subtotal)}</span></div>
      <div class="summary-line"><span>GST 5%</span><span>${money(order.gst)}</span></div>
      <div class="summary-line total"><span>Total</span><span>${money(order.total)}</span></div>
    </div>
    <div class="saved">✓ Order saved</div>
    <a href="/" class="new-order">New order</a>
  `;
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[char]));
}
