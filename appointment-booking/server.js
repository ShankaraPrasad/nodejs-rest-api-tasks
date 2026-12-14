const express = require("express");
const path = require("path");

const app = express();
const PORT = 5000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

const doctors = [
  "Dr. Anjali Rao (Cardiology)",
  "Dr. Kiran Reddy (Dermatology)",
  "Dr. Meera Shah (General Physician)"
];

const slots = [
  "15 Dec, 10:00 AM",
  "15 Dec, 11:00 AM",
  "15 Dec, 12:00 PM",
  "16 Dec, 10:00 AM",
  "16 Dec, 11:00 AM"
];

const appointments = [];
let nextAppointmentNumber = 1001;

app.get("/api/doctors", (req, res) => res.json(doctors));
app.get("/api/slots", (req, res) => res.json(slots));

app.post("/api/appointments", (req, res) => {
  const { patientName, phone, doctor, slot } = req.body;

  // Validate required fields and phone number.
  if (!patientName || !patientName.trim() ||
      !phone || !doctor || !slot) {
    return res.status(400).json({
      message: "Check your details",
      error: "All fields are required."
    });
  }

  if (!/^\d{10}$/.test(String(phone))) {
    return res.status(400).json({
      message: "Check your details",
      error: "Phone must be 10 digits"
    });
  }

  if (!doctors.includes(doctor) || !slots.includes(slot)) {
    return res.status(400).json({
      message: "Check your details",
      error: "Choose a valid doctor and time slot."
    });
  }

  // A doctor cannot have two appointments in the same slot.
  const alreadyBooked = appointments.some(
    appointment => appointment.doctor === doctor && appointment.slot === slot
  );

  if (alreadyBooked) {
    return res.status(409).json({
      message: "Slot not available",
      error: `${slot} is already booked. Pick another slot.`
    });
  }

  const appointment = {
    id: `APT${nextAppointmentNumber++}`,
    patientName: patientName.trim(),
    phone: String(phone),
    doctor,
    slot,
    createdAt: new Date().toISOString()
  };

  appointments.push(appointment);
  res.status(201).json({
    message: "Appointment booked",
    appointment
  });
});

app.get("/api/appointments", (req, res) => {
  res.json(appointments);
});

app.listen(PORT, () => {
  console.log(`Appointment app running at http://localhost:${PORT}`);
});
