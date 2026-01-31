# MedVault — Secure Digital Medical Records System

MERN stack application for secure storage and sharing of medical records.

## Tech Stack

- **Frontend:** React, React Router v6, Tailwind CSS, Axios, Context API, Framer Motion
- **Backend:** Node.js, Express, MongoDB, Mongoose, Multer + GridFS, JWT (Access + Refresh), Bcrypt, Helmet, CORS

## Setup

### 1. Install dependencies

From the project root:

```bash
npm run install:all
```

Or manually:

```bash
npm install
cd backend && npm install --legacy-peer-deps
cd ../frontend && npm install
```

If backend install fails due to peer dependencies, use `npm install --legacy-peer-deps` in the backend folder.

### 2. Environment variables

**Backend** — copy `backend/.env.example` to `backend/.env` and set:

- `MONGO_URI` — MongoDB connection string (e.g. Atlas)
- `MONGO_USERNAME` / `MONGO_PASSWORD` — if not included in URI
- `JWT_SECRET` — secret for access tokens
- `REFRESH_SECRET` — secret for refresh tokens
- `PORT` — server port (default 5000)
- `FRONTEND_URL` — e.g. `http://localhost:3000`

**Frontend** (optional) — create `frontend/.env`:

- `REACT_APP_API_URL` — e.g. `http://localhost:5000/api` (defaults to this if not set)

### 3. Run the app

From the project root:

```bash
npm run dev
```

This starts:

- Backend: `http://localhost:5000`
- Frontend: `http://localhost:3000`

Or run separately:

```bash
npm run server   # backend only
npm run client   # frontend only
```

## Features

- **Auth:** Register (Patient/Doctor), Login, Refresh Token, Forgot/Reset Password
- **Patient:** Upload records (PDF/Images), view records, share with doctor (expiry), view/respond to access requests, profile, activity logs
- **Doctor:** Dashboard, view shared records, request access, view requests, patients list, profile, activity logs
- **UI:** Blue/teal medical theme, responsive layout, Framer Motion animations, medical cross loader

## API Overview

- `POST /api/auth/register` — Register
- `POST /api/auth/login` — Login
- `POST /api/auth/refresh` — Refresh token
- `POST /api/auth/forgot` — Forgot password
- `POST /api/auth/reset` — Reset password
- `GET /api/records/:patientId` — List records (patient or authorized)
- `POST /api/records/upload` — Upload file (multipart)
- `POST /api/records/share/:recordId` — Share record with doctor
- `GET /api/records/view/:recordId` — View record metadata
- `GET /api/records/download/:recordId` — Download file
- `GET /api/doctor/shared` — Shared records (doctor)
- `POST /api/doctor/request` — Request access (doctor)
- `GET /api/requests` — Access requests (patient)
- `PATCH /api/requests/:id/respond` — Approve/Reject (patient)
- `GET /api/audit` — Activity logs
- `PATCH /api/user/profile` — Update profile

## Project structure

```
medvault/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   └── utils/
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── utils/
│   │   └── App.js
│   └── public/
└── package.json
```

## License

MIT
