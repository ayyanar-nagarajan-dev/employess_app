# Employee Registration, Authentication & Profile Management

A full-stack web app where employees can register, log in, and view their profile.

## Tech Stack
- Frontend: React (Vite), React Router, Axios
- Backend: Node.js, Express.js
- Database: PostgreSQL
- Auth: JWT, bcrypt

## Features
- Employee registration with client and server validation
- Unique email check and bcrypt password hashing
- Login with JWT authentication
- Protected Home page showing the employee profile card
- Logout, and automatic redirect on expired or invalid tokens

## Setup

### 1. Database
Create the database and table using `backend/database.sql`.

### 2. Backend
```bash
cd backend
npm install
cp .env.example .env     # then edit .env with your DB password and JWT secret
npm run dev
```
Runs on http://localhost:5000

### 3. Frontend
```bash
cd frontend
npm install
npm run dev
```
Runs on http://localhost:5173

## API Endpoints

| Method | Endpoint | Description | Auth |
|---|---|---|---|
| POST | /api/auth/register | Register an employee | No |
| POST | /api/auth/login | Log in, returns a JWT | No |
| GET | /api/employees/profile | Get logged-in employee details | Yes (Bearer token) |

## Project Structure
```
employee-app/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── routes/
│   ├── utils/
│   ├── database.sql
│   └── server.js
└── frontend/
    └── src/
        ├── api/
        ├── components/
        └── pages/
```
