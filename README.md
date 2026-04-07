# Student Leave Backend

This backend now runs as a small structured Express + MongoDB service for the student leave platform.

## Features

- MongoDB persistence with Mongoose
- Automatic seeding from `data/leaves.json` when the database is empty
- Request validation for leave creation and approval actions
- Safer approval flow that blocks duplicate and out-of-order decisions
- Health endpoint for quick connectivity checks

## API endpoints

- `GET /api/health` - check backend status
- `GET /api/leaves` - list all leave requests
- `GET /api/leaves/:id` - get a leave request by id
- `POST /api/leaves` - create a new leave request
- `POST /api/leaves/:id/action` - approve or reject a leave request

## Start the backend

1. Open a terminal in `backend/`
2. Run `npm install`
3. Copy `.env.example` to `.env`
4. Set `MONGO_URI` to your MongoDB local or Atlas connection string
5. Run `npm run dev` or `npm start`

The backend listens on `http://localhost:4000` and serves the API under `/api`.

## Seed sample data

1. Ensure your MongoDB URI is configured in `backend/.env`
2. If using Atlas, whitelist your current IP address in MongoDB Atlas Network Access
3. Run `npm run seed` from `backend/`

The seed script loads sample leave requests from `backend/data/leaves.json` and inserts them when the database is empty.

## Environment

- `MONGO_URI` - MongoDB connection string
- `PORT` - optional HTTP port, default `4000`
- `CLIENT_ORIGIN` - frontend origin for CORS, default `http://localhost:5173`
