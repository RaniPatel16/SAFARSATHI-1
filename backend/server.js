require("dotenv").config();

const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const Booking = require("./models/Booking");
const User = require("./models/User");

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
    console.log(
      "MongoDB connection error:",
      error.message
    );
  });


// ========================================
// HOME / TEST ROUTE
// ========================================

app.get("/", (req, res) => {

  res.json({
    success: true,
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
// SIGN UP API
// ========================================

app.post("/api/auth/signup", async (req, res) => {

  try {

    console.log(
      "Signup data received:",
      req.body
    );


    const {
      name,
      email,
      phone,
      password,
    } = req.body;


    // ====================================
    // CHECK REQUIRED FIELDS
    // ====================================

    if (
      !name ||
      !email ||
      !phone ||
      !password
    ) {

      return res.status(400).json({
        success: false,
        message: "Please fill all fields.",
      });

    }


    // ====================================
    // CHECK EMAIL
    // ====================================

    const existingUser =
      await User.findOne({
        email: email.toLowerCase(),
      });


    if (existingUser) {

      return res.status(400).json({
        success: false,
        message:
          "An account with this email already exists.",
      });

    }


    // ====================================
    // HASH PASSWORD
    // ====================================

    const hashedPassword =
      await bcrypt.hash(
        password,
        10
      );


    // ====================================
    // CREATE USER
    // ====================================

    const user = new User({

      name: name,

      email: email.toLowerCase(),

      phone: phone,

      password: hashedPassword,

    });


    const savedUser =
      await user.save();


    console.log(
      "User created successfully:",
      savedUser.email
    );


    // ====================================
    // RESPONSE
    // ====================================

    res.status(201).json({

      success: true,

      message:
        "Account created successfully 🚀",

      user: {

        id: savedUser._id,

        name: savedUser.name,

        email: savedUser.email,

        phone: savedUser.phone,

      },

    });

  } catch (error) {

    console.log(
      "Signup error:",
      error.message
    );


    res.status(500).json({

      success: false,

      message:
        "Failed to create account.",

      error:
        error.message,

    });

  }

});


// ========================================
// LOGIN API
// ========================================

app.post("/api/auth/login", async (req, res) => {

  try {

    console.log(
      "Login data received:",
      req.body
    );


    const {
      email,
      password,
    } = req.body;


    // ====================================
    // CHECK REQUIRED FIELDS
    // ====================================

    if (
      !email ||
      !password
    ) {

      return res.status(400).json({

        success: false,

        message:
          "Please enter email and password.",

      });

    }


    // ====================================
    // FIND USER
    // ====================================

    const user =
      await User.findOne({

        email:
          email.toLowerCase(),

      });


    if (!user) {

      return res.status(401).json({

        success: false,

        message:
          "User not found.",

      });

    }


    // ====================================
    // CHECK PASSWORD
    // ====================================

    const passwordMatch =
      await bcrypt.compare(
        password,
        user.password
      );


    if (!passwordMatch) {

      return res.status(401).json({

        success: false,

        message:
          "Incorrect password.",

      });

    }


    // ====================================
    // LOGIN SUCCESS
    // ====================================

    console.log(
      "Login successful:",
      user.email
    );


    res.json({

      success: true,

      message:
        "Login successful 🚀",

      user: {

        id: user._id,

        name: user.name,

        email: user.email,

        phone: user.phone,

      },

    });

  } catch (error) {

    console.log(
      "Login error:",
      error.message
    );


    res.status(500).json({

      success: false,

      message:
        "Login failed.",

      error:
        error.message,

    });

  }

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

    console.log(
      "Booking data received:",
      req.body
    );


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


    const finalPassengerName =
      passengerName || name;


    // ====================================
    // VALIDATION
    // ====================================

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

        message:
          "Please provide all booking details.",

        receivedData:
          req.body,

      });

    }


    // ====================================
    // CREATE BOOKING
    // ====================================

    const booking =
      new Booking({

        passengerName:
          finalPassengerName,

        email,

        phone,

        airline,

        flightNumber,

        from,

        to,

        price,

      });


    const savedBooking =
      await booking.save();


    console.log(
      "Booking saved successfully:",
      savedBooking
    );


    // ====================================
    // RESPONSE
    // ====================================

    res.status(201).json({

      success: true,

      message:
        "Booking saved successfully 🚀",

      booking:
        savedBooking,

    });

  } catch (error) {

    console.log(
      "Booking error:",
      error.message
    );


    res.status(500).json({

      success: false,

      message:
        "Failed to save booking",

      error:
        error.message,

    });

  }

});


// ========================================
// GET ALL BOOKINGS API
// ========================================

app.get("/api/bookings", async (req, res) => {

  try {

    const bookings =
      await Booking.find().sort({

        createdAt: -1,

      });


    res.json({

      success: true,

      bookings:
        bookings,

    });

  } catch (error) {

    console.log(
      "Get bookings error:",
      error.message
    );


    res.status(500).json({

      success: false,

      message:
        "Failed to fetch bookings",

      error:
        error.message,

    });

  }

});


// ========================================
// START SERVER
// ========================================

const PORT = 5000;


app.listen(PORT, () => {

  console.log(
    `Server running on port ${PORT}`
  );

});