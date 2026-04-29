# 🚗 GaadiWala – Smart Multi-Service Transport Platform

## Overview

**GaadiWala** is a full-stack transport platform inspired by modern mobility systems like Uber and Ola, extended with additional real-world services such as:

* Ride Booking
* Mass / Group Travel Booking
* Emergency Ambulance Services
* Admin Management Dashboard
* Map-based distance estimation

The system is designed to simulate a scalable, modular transport ecosystem with role-based access control and end-to-end workflows.

---

## Problem Statement

Traditional transport booking systems focus only on individual ride booking. There is a lack of:

* Unified platform for multiple transport services
* Emergency services integration
* Group travel booking systems
* Centralized admin control

GaadiWala solves this by combining all services into a single system.

---

## Key Features

### User Features

* Search rides with pickup & drop
* View available vehicles dynamically
* Fare estimation
* Booking workflow (Search → Select → Checkout → Payment → Confirmation)
* Mass booking for group travel
* Ambulance emergency request system
* Booking history dashboard

### Admin Features

* Role-based authentication
* Separate admin dashboard
* Manage users
* Manage vehicles
* View all bookings (ride, mass, ambulance)
* Monitor payment status

---

## Tech Stack

### Frontend

* React (Vite)
* React Router
* Axios
* Leaflet (Maps)
* Framer Motion (UI animations)

### Backend

* Node.js
* Express.js
* MongoDB (Mongoose)
* JWT Authentication

### Other Tools

* OpenStreetMap (Map tiles)
* Nominatim (Geocoding)
* Browser Print API (`window.print()` for receipts)

---

## System Architecture

```
Frontend (React)
   |
   | API Calls (Axios)
   ↓
Backend (Express Server)
   |
   | Business Logic (Controllers)
   ↓
Database (MongoDB)
```

---

## Authentication Flow

```
User Login
   ↓
Backend validates credentials
   ↓
JWT token generated
   ↓
Frontend stores token + user role
   ↓
Route access based on role
```

---

## Role-Based Access Control (RBAC)

| Role     | Access              |
| -------- | ------------------- |
| Customer | Booking, Dashboard  |
| Provider | Vehicle management  |
| Admin    | Full system control |

---

## Booking Workflow (Standard Ride)

```
Search Ride
   ↓
Select Vehicle
   ↓
Fare Calculation
   ↓
Checkout
   ↓
Payment
   ↓
Booking Confirmation
   ↓
Receipt Generation
```

---

## Mass Booking Workflow

```
Fill Group Details
   ↓
Map Distance Estimation
   ↓
Fare Summary
   ↓
Payment
   ↓
Booking Confirmation
```

---

## Ambulance Workflow

```
Enter Emergency Details
   ↓
Location Detection (Map)
   ↓
Priority Selection
   ↓
Fare Calculation
   ↓
Payment
   ↓
Emergency Request Confirmation
```

---

## Map Integration

Maps are implemented using:

* Leaflet + OpenStreetMap
* Nominatim API for geocoding

### Working:

```
User enters location
   ↓
Geocoding API converts to coordinates
   ↓
Markers placed on map
   ↓
Distance calculated (straight-line)
```

---

## Project Structure

```
backend/
 ├── controllers/
 ├── models/
 ├── routes/
 ├── middleware/
 ├── config/
 └── server.js

frontend/
 ├── src/
 │   ├── pages/
 │   ├── components/
 │   ├── services/
 │   ├── routes/
 │   └── context/
 └── index.html
```

---

## Database Models

### User

* name
* email
* password
* role (customer, provider, admin)

### Vehicle

* brand
* model
* category
* base_fare
* per_km_rate

### Booking

* user
* vehicle
* pickup
* drop
* status

### MassBooking

* passengersCount
* vehicleType
* pickup
* destination

### AmbulanceRequest

* emergencyType
* priorityLevel
* location

---

## Admin Dashboard Modules

* System Stats
* User Management
* Vehicle Management
* Booking Monitoring
* Payment Overview

---

## Installation & Setup

### Backend

```bash
cd backend
npm install
npm start
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

---

## Admin Setup

Run:

```bash
node seedAdmin.js
```

Login credentials:

```
Email: admin@gaadiwala.com
Password: Admin@123
```

---

## API Endpoints (Sample)

```
POST   /api/auth/login
GET    /api/vehicles
POST   /api/bookings
GET    /api/bookings/my-bookings

Admin:
GET    /api/admin/users
GET    /api/admin/vehicles
GET    /api/admin/bookings
```

---

## Current Limitations

* Payment gateway is mocked (no real transactions)
* Distance calculation is straight-line (not real route)
* No real-time driver tracking
* No notification system

---

## Future Enhancements

* Live GPS tracking
* Real payment integration (Razorpay/Stripe)
* AI-based fare prediction
* Driver allocation system
* Push notifications
* Route optimization

---

## Conclusion

GaadiWala demonstrates a scalable, modular, real-world transport platform combining multiple services into a unified system with role-based access and modern UI.

