# Node.js Fundamentals + REST API Development

This repository contains the two applications shown in the reference screenshot:

1. **Canteen Billing** — `http://localhost:3000`
2. **Appointment Booking REST API** — `http://localhost:5000`

Both applications use Node.js, Express, plain HTML/CSS/JavaScript, and in-memory data.
No database is required for this learning task. Data resets when the server restarts.

## Requirements
- Node.js 18 or later
- npm

## 1. Run Canteen Billing
Open a terminal in the `canteen-billing` folder:

```bash
npm install
npm start
```

Open `http://localhost:3000`.

### Features
- Enter a student name and quantities for menu items.
- Generate a bill with subtotal, 5% GST, and total.
- Each successful order receives an order ID.
- Orders are stored in the server's in-memory array.
- The browser displays the generated bill and saved status.

## 2. Run Appointment Booking
Open another terminal in the `appointment-booking` folder:

```bash
npm install
npm start
```

Open `http://localhost:5000`.

### Features
- Enter patient name, 10-digit phone number, doctor, and time slot.
- Successful booking returns HTTP `201 Created`.
- Invalid input returns HTTP `400 Bad Request`.
- A slot already booked for the same doctor returns HTTP `409 Conflict`.
- Bookings are stored in the server's in-memory array.

## REST API
`POST /api/appointments`

Example request:

```json
{
  "patientName": "Ravi Kumar",
  "phone": "9876543210",
  "doctor": "Dr. Anjali Rao (Cardiology)",
  "slot": "15 Dec, 10:00 AM"
}
```

Example success response:

```json
{
  "message": "Appointment booked",
  "appointment": {
    "id": "APT1001",
    "patientName": "Ravi Kumar",
    "phone": "9876543210",
    "doctor": "Dr. Anjali Rao (Cardiology)",
    "slot": "15 Dec, 10:00 AM"
  }
}
```

You can inspect bookings with `GET /api/appointments`.

## GitHub
Create a GitHub repository, then from this project folder run:

```bash
git init
git add .
git commit -m "Add Node.js billing and appointment apps"
git branch -M main
git remote add origin YOUR_GITHUB_REPOSITORY_URL
git push -u origin main
```
