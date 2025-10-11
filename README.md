# Appointment Booking Application Using React Native & Express Js 👋

A full-stack appointment booking system for salons, built with **React Native**, **Express.js**, and **MongoDB**.  
It helps salons manage clients, staff, and bookings — all in one place.

![App Screenshot](./assets/app_images/app_screenshot.png)

## ✨ Core Features

- **User Accounts** – Secure signup & login system using hashed passwords
- **Service Selection** – Choose from available salon services
- **Smart Slot Booking** – Check real-time availability and book instantly
- **Staff Assignment** – Let users pick their preferred stylist or staff member
- **Rescheduling** – Users can modify existing appointments with ease
- **Session Cookies** – Seamless authentication and persistent sessions

---

## 🔔 Smart Push Notifications (FCM)

Real-time booking updates for users and staff — confirmations, reminders, and cancellations sent instantly via Firebase Cloud Messaging.

## 🧑‍💼 Admin

**Add & Manage Staff** – Create, update, or remove staff profiles

**View All Appointments** – Centralized control of user bookings

**Access Control** – Admins have full access over system operations

## 🔐 Security

**Bcrypt** – Password hashing for secure authentication

**Session Cookies** – Ensures authenticated, persistent user sessions

**Role-Based Access** – User vs. Admin privilege separation

## 🧰 Tech Stack

| Layer              | Technology                       |
| ------------------ | -------------------------------- |
| Frontend           | React Native                     |
| Backend            | Node.js + Express.js             |
| Database           | MongoDB                          |
| Push Notifications | Firebase Cloud Messaging (FCM)   |
| Authentication     | Cookie-based session with bcrypt |

## 🧑‍💻 Development Tools

**Postman** – API testing

**Mongoose** – ODM for MongoDB

**Expo** – Streamlined React Native development workflow

## ⚙️ Setup Instructions

**Clone the repository**

git clone https://github.com/adithyanashok/booking-app-react-native

Mobile App Setup
cd booking-app-react-native
npm install
npx expo start

Backend Setup
git clone https://github.com/adithyanashok/booking-app-backend

cd booking-app-backend

npm install
npm start

Create .env file
PORT=your-port

JWT_SEC=your-jwt-secret

SESSION_SEC=your-session-secret

MONGO_URL=your-mongo-url
