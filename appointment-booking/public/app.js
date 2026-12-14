const form = document.getElementById("appointmentForm");
const results = document.getElementById("results");

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const payload = {
    patientName: document.getElementById("patientName").value,
    phone: document.getElementById("phone").value.trim(),
    doctor: document.getElementById("doctor").value,
    slot: document.getElementById("slot").value
  };

  try {
    const response = await fetch("/api/appointments", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    const data = await response.json();

    if (response.status === 201) {
      showResult("success", "201 Created", data.message,
        `${data.appointment.id} · ${data.appointment.doctor} · ${data.appointment.slot}`);
    } else if (response.status === 400) {
      showResult("bad", "400 Bad request", data.message, data.error);
    } else if (response.status === 409) {
      showResult("conflict", "409 Conflict", data.message, data.error);
    } else {
      showResult("bad", `${response.status} Error`, "Request failed", data.error || "");
    }
  } catch (error) {
    showResult("bad", "Network error", "Could not contact the server", error.message);
  }
});

function showResult(type, badge, title, detail) {
  const card = document.createElement("div");
  card.className = `result ${type}`;

  const badgeElement = document.createElement("div");
  badgeElement.className = "badge";
  badgeElement.textContent = badge;

  const titleElement = document.createElement("div");
  titleElement.className = "result-title";
  titleElement.textContent = title;

  const detailElement = document.createElement("div");
  detailElement.className = "detail";
  detailElement.textContent = detail;

  card.append(badgeElement, titleElement, detailElement);
  results.prepend(card);
}
