require("dotenv").config();

const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const Booking = require("./models/Booking");

const app = express();

app.use(express.json());
app.use(cors());

// ========================================
// MONGODB CONNECTION
// ========================================

mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("MongoDB connected successfully");
  })
  .catch((error) => {
    console.log("MongoDB connection error:", error.message);
  });

// ========================================
// HOME / TEST ROUTE
// ========================================

app.get("/", (req, res) => {
  res.json({
    message: "SafarSaathi Backend is Running 🚀",
  });
});

// ========================================
// HEALTH CHECK API
// ========================================

app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "SafarSaathi API is working 🚀",
  });
});

// ========================================
// FLIGHTS API
// ========================================

app.get("/api/flights", (req, res) => {
  const flights = [
    {
      id: "1",
      airline: "IndiGo",
      flightNumber: "6E-123",
      from: "Ahmedabad",
      to: "Delhi",
      departure: "08:00 AM",
      arrival: "09:45 AM",
      price: 4500,
    },
    {
      id: "2",
      airline: "Air India",
      flightNumber: "AI-456",
      from: "Ahmedabad",
      to: "Delhi",
      departure: "11:30 AM",
      arrival: "01:20 PM",
      price: 5200,
    },
    {
      id: "3",
      airline: "Akasa Air",
      flightNumber: "QP-789",
      from: "Ahmedabad",
      to: "Delhi",
      departure: "04:00 PM",
      arrival: "05:45 PM",
      price: 4800,
    },
  ];

  res.json({
    success: true,
    flights: flights,
  });
});

// ========================================
// CREATE BOOKING API
// ========================================

app.post("/api/bookings", async (req, res) => {
  try {
    console.log("Booking data received:", req.body);

    const {
      name,
      passengerName,
      email,
      phone,
      airline,
      flightNumber,
      from,
      to,
      price,
    } = req.body;

    const finalPassengerName = passengerName || name;

    if (
      !finalPassengerName ||
      !email ||
      !phone ||
      !airline ||
      !flightNumber ||
      !from ||
      !to ||
      price === undefined
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide all booking details.",
        receivedData: req.body,
      });
    }

    const booking = new Booking({
      passengerName: finalPassengerName,
      email,
      phone,
      airline,
      flightNumber,
      from,
      to,
      price,
    });

    const savedBooking = await booking.save();

    console.log("Booking saved successfully:", savedBooking);

    res.status(201).json({
      success: true,
      message: "Booking saved successfully 🚀",
      booking: savedBooking,
    });

  } catch (error) {
    console.log("Booking error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to save booking",
      error: error.message,
    });
  }
});
// ========================================
// GET ALL BOOKINGS API
// ========================================

app.get("/api/bookings", async (req, res) => {
  try {
    const bookings = await Booking.find().sort({
      createdAt: -1,
    });

    res.json({
      success: true,
      bookings: bookings,
    });

  } catch (error) {
    console.log("Get bookings error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to fetch bookings",
      error: error.message,
    });
  }
});
// ========================================
// START SERVER
// ========================================

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});