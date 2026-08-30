# ✈️ SafarSaathi

SafarSaathi is a React Native travel application designed to help users search for flights, select a flight, enter passenger information, and save booking details.

The project currently includes a React Native mobile application connected to a Node.js/Express backend and MongoDB Atlas database.

---

## 📱 Introduction

SafarSaathi currently provides these 6 main features:

1. ✈️ **Flight Search**  
   Users can search for available flights.

2. 🛫 **Available Flights**  
   The application displays available flights with airline, flight number, route, timing, and price.

3. 🎫 **Flight Selection**  
   Users can select a flight and continue to passenger details.

4. 👤 **Passenger Information**  
   Users can enter passenger name, email address, and phone number.

5. 💾 **Booking Storage**  
   Passenger and selected flight information is sent to the backend and stored in MongoDB Atlas.

6. 🧳 **My Trips**  
   Users can view their saved bookings retrieved from the backend.

---

# 🛠️ Technologies Used

## Frontend

- React Native
- Expo
- Expo Router
- JavaScript / TypeScript
- React Hooks
- Fetch API

## Backend

- Node.js
- Express.js
- CORS
- Mongoose
- dotenv

## Database

- MongoDB Atlas

---

# 🏗️ Project Architecture

The current application follows this architecture:

```text
React Native Mobile App
        │
        │ HTTP Requests
        ▼
Node.js + Express Backend
        │
        │ Mongoose
        ▼
MongoDB Atlas
