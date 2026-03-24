# SustanaBites - Full Stack Food Rescue Platform

SustanaBites is a full-stack web application designed to reduce food waste by allowing users to discover and purchase discounted surplus meals from nearby restaurants.

---

## Overview

The platform enables users to:

* Browse available food deals based on location
* Place pickup orders
* Reduce food waste while saving money

The project is divided into:

* Frontend: React-based web application
* Backend: Node.js REST API with MongoDB

---

## Tech Stack

### Frontend

* React (with Create React App)
* React Router DOM

### Backend

* Node.js
* Express.js
* MongoDB with Mongoose
* JWT Authentication
* bcrypt (password hashing)

---

## Project Structure

```
sustanabites-backend/
  controllers/
  models/
  routes/
  server.js
  seedDeals.js
  sampleData.js

sustanabites-frontend/
  public/
  src/
    components/common/
    pages/
    services/api.js
  App.js
```

---

## Features

* User authentication (signup/login)
* Browse food deals by location
* Deal selection and checkout flow
* Order creation and confirmation
* Basic order history retrieval

---

## Getting Started

### Prerequisites

* Node.js (v18 or higher)
* MongoDB (local instance or MongoDB Atlas)

---

### Backend Setup

```bash
cd sustanabites-backend
npm install
```

Create a `.env` file:

```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/sustanabites
JWT_SECRET=your_secret_key
```

Run backend:

```bash
npm run dev
```

Backend runs at:

```
http://localhost:5000
```

---

### Frontend Setup

```bash
cd sustanabites-frontend
npm install
npm start
```

Frontend runs at:

```
http://localhost:3000
```

Note: API base URL is currently defined in `src/services/api.js`.

---

## Database Seeding

Run seed scripts:

```bash
cd sustanabites-backend
node seedDeals.js
```

```bash
node sampleData.js
```

Note:

* `seedDeals.js` matches current frontend schema
* `sampleData.js` uses a different structure and may require adjustments

---

## API Endpoints

Base URL:

```
http://localhost:5000/api
```

### Authentication

* POST `/auth/signup`
* POST `/auth/login`

### Food Deals

* GET `/food-deals`
* GET `/food-deals?location=<location>`
* GET `/food-deals/:id`
* POST `/food-deals`

### Orders

* POST `/orders`
* GET `/orders/user/:userId`
* GET `/orders/:id`

---

## Sample Request

### Create Order

```json
{
  "user": "<mongodb-user-id>",
  "restaurant": "The Andhra Kitchen",
  "dealTitle": "Spicy Red Curry Special",
  "foodType": "Veg",
  "allergies": "Peanuts",
  "peopleCount": 2,
  "paymentMethod": "UPI",
  "totalAmount": 279
}
```

---

## User Flow

1. User signs up or logs in
2. Browses deals based on location
3. Selects a deal
4. Completes checkout
5. Receives confirmation

---

## Known Limitations

* Authentication middleware not yet enforced on all routes
* API base URL is hardcoded in frontend
* Geolocation API key is a placeholder
* Debug logs present in some modules

---

## Scripts

### Backend

* `npm run dev` – run with nodemon
* `npm start` – run production server

### Frontend

* `npm start` – start development server
* `npm run build` – build production bundle
* `npm test` – run tests

---

## Troubleshooting

* Ensure backend is running before frontend
* Verify MongoDB connection string
* Ensure JWT secret is configured
* Run seed scripts if no data appears

---

## Future Improvements

* Implement protected routes using JWT middleware
* Move API configuration to environment variables
* Add validation and error handling
* Introduce testing (unit + integration)
* Improve data consistency across seed scripts

---

## Contributors

* Sakshi Ghodke
