# SustanaBites - Project Documentation

SustanaBites is a full-stack food rescue platform where users can browse discounted surplus meals, place pickup orders, and reduce food waste.

This repository contains:

- `sustanabites-frontend`: React web app
- `sustanabites-backend`: Node.js + Express + MongoDB API

## Tech Stack

Frontend:

- React 19
- React Router DOM
- Create React App tooling

Backend:

- Node.js + Express
- MongoDB + Mongoose
- JWT authentication
- bcrypt password hashing

## Project Structure

```text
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

## Features

- User signup and login
- Browse food deals by location
- Deal selection and checkout flow
- Order creation and confirmation page
- Basic order history API (by user ID)

## Getting Started

### Prerequisites

- Node.js 18+
- MongoDB local instance or MongoDB Atlas URI

### 1. Backend Setup

```bash
cd sustanabites-backend
npm install
```

Create a `.env` file in `sustanabites-backend`:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/sustainabite
JWT_SECRET=your_super_secret_key
```

Run backend:

```bash
npm run dev
```

Backend base URL:

```text
http://localhost:5000
```

### 2. Frontend Setup

```bash
cd sustanabites-frontend
npm install
npm start
```

Frontend app URL:

```text
http://localhost:3000
```

Note: Frontend API base is currently hardcoded in `src/services/api.js` as `http://localhost:5000/api`.

## Database Seeding

Two seed scripts exist in backend:

```bash
cd sustanabites-backend
node seedDeals.js
```

```bash
cd sustanabites-backend
node sampleData.js
```

Important:

- `seedDeals.js` inserts deals that match current frontend fields (`title`, `restaurant`, `location`, `address`, `price`, `originalPrice`, `image`).
- `sampleData.js` uses a different shape (`name`, `discountedPrice`, `quantity`, etc.) and may not align with the active `FoodDeal` schema.

## API Endpoints

Base path: `http://localhost:5000/api`

Authentication:

- `POST /auth/signup`
- `POST /auth/login`

Food Deals:

- `GET /food-deals`
- `GET /food-deals?location=Koramangala`
- `GET /food-deals/:id`
- `POST /food-deals`

Orders:

- `POST /orders`
- `GET /orders/user/:userId`
- `GET /orders/:id`

## Request/Response Notes

### Signup Request Body

```json
{
  "name": "Asha",
  "email": "asha@example.com",
  "phone": "9876543210",
  "password": "secret123"
}
```

### Login Request Body

```json
{
  "email": "asha@example.com",
  "password": "secret123"
}
```

### Create Order Request Body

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

## Current User Flow

1. Sign up or log in
2. Go to Browse page and select location/deal
3. Click a deal to open Checkout
4. Fill order details and place order
5. View confirmation in Thank You page and print bill

## Known Limitations

- No backend route protection middleware yet (JWT is generated but not enforced on API routes).
- Frontend stores auth token/user in localStorage only.
- Google geolocation reverse lookup in Browse page contains placeholder API key (`YOUR_GOOGLE_API_KEY`).
- Several debug logs are still present in frontend and backend controllers.

## Scripts

Backend (`sustanabites-backend/package.json`):

- `npm run dev` - start with nodemon
- `npm start` - start with node

Frontend (`sustanabites-frontend/package.json`):

- `npm start` - run development server
- `npm run build` - build production bundle
- `npm test` - run tests

## Quick Troubleshooting

- If frontend cannot fetch deals, confirm backend is running at `http://localhost:5000`.
- If MongoDB connection fails, verify `MONGODB_URI` in backend `.env`.
- If login/signup fails with token errors, confirm `JWT_SECRET` is set.
- If no deals appear, seed data using `node seedDeals.js`.

## Future Improvements

- Add auth middleware and protected routes
- Replace hardcoded API base with environment variables
- Add validation for request payloads
- Add unit and integration tests
- Normalize seed scripts and schema compatibility
