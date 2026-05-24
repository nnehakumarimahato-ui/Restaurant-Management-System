# Restaurant Table Reservation & Order Management System

A full-stack restaurant management platform built with React, Node.js, Express, and SQLite.

## Features
- Table reservation creation and filtering
- Dine-in order creation and billing
- Kitchen order status updates
- Reservation and order dashboards
- Prevents overlapping bookings on the same table
- SQLite persistence with seed data

## Tech Stack
- Frontend: React + Vite
- Backend: Node.js + Express
- Database: SQLite

## Setup
### Requirements
- Node.js 18 or newer
- npm included with Node.js

### Backend
1. Open a terminal in `backend`
2. Run `npm install`
3. Run `npm start`
4. Backend listens on `http://localhost:4000`

### Frontend
1. Open a terminal in `frontend`
2. Run `npm install`
3. Run `npm run dev`
4. Open the provided localhost URL in the browser

### Demo login credentials
- `alice@example.com` / role `Customer`
- `waiter@example.com` / role `Waiter`
- `chef@example.com` / role `Chef`
- `admin@example.com` / role `Admin`

## Deployment
- Deploy the backend API to a host such as Render, Railway, or Fly.io.
- Deploy the frontend to Vercel or Netlify.
- Update `frontend/src/services/api.js` with the production backend URL if needed.
- Ensure the backend uses `http://localhost:4000/api` for local development and the deployed host for production.

## API Endpoints
- `POST /api/reservations`
- `GET /api/reservations`
- `POST /api/orders`
- `PUT /api/orders/:id/status`
- `GET /api/orders/:id`
- `POST /api/menu-items`
- `GET /api/dashboard/summary`
- `GET /api/tables`

## Notes
- The backend automatically seeds tables, menu items, and demo users on first run.
- Use the role selector in the frontend to view waiter, chef, or admin functionality.
