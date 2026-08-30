# ✈️ SafarSaathi

## Travel & Flight Booking Application

SafarSaathi is a React Native travel application that provides a basic flight booking workflow. Users can search for flights, select a flight, enter passenger details, save the booking to MongoDB Atlas, and view their saved bookings in the My Trips section.

The project is built with a React Native frontend, Node.js/Express backend, and MongoDB Atlas database.

---

## 📱 Introduction

SafarSaathi currently provides 6 main features:

1. ✈️ **Flight Search**  
   Users can search for available flights.

2. 🛫 **Available Flights**  
   Displays airline, flight number, route, timing, and price.

3. 🎫 **Flight Selection**  
   Users can select a flight and continue to passenger details.

4. 👤 **Passenger Information**  
   Users can enter passenger name, email, and phone number.

5. 💾 **Booking Storage**  
   Booking information is sent to the backend and stored in MongoDB Atlas.

6. 🧳 **My Trips**  
   Users can retrieve and view their saved bookings.

---

## 🛠️ Technologies Used

### Frontend

- React Native
- Expo
- Expo Router
- TypeScript
- React Hooks
- Fetch API

### Backend

- Node.js
- Express.js
- Mongoose
- CORS
- dotenv

### Database

- MongoDB Atlas

---

## 🏗️ Project Architecture

```text
React Native App
       │
       │ Fetch API
       ▼
Node.js + Express
       │
       │ Mongoose
       ▼
MongoDB Atlas
