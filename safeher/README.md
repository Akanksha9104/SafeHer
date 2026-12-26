# SafeHer – MERN starter application

A full-stack safety companion MVP built with React + Vite, Express, MongoDB and JWT.

## Included
- Registration and login with hashed passwords and JWT
- Protected dashboard
- Trusted contacts CRUD
- Incident reports CRUD (create/list)
- Current-location capture in the browser (permission required)
- Safety timer UI
- SOS demo workflow recorded in MongoDB
- Responsive lavender/purple UI

## Safety notice
This is an educational MVP, not a certified emergency-response service. The SOS endpoint records an alert in the application only. It does NOT send SMS, call emergency services, or guarantee that anyone receives an alert. Do not rely on this app for personal safety until real notification providers, delivery receipts, abuse protections, privacy/security review, and field testing are implemented.

## Requirements
- Node.js 20+
- MongoDB local instance or MongoDB Atlas connection string

## 1. Backend setup
Open a terminal in `server`:

```bash
npm install
```

Copy `.env.example` to `.env` and set `MONGODB_URI` and a long random `JWT_SECRET`.

```bash
npm run dev
```

Backend runs at `http://localhost:5000`.

## 2. Frontend setup
Open another terminal in `client`:

```bash
npm install
```

Copy `.env.example` to `.env`.

```bash
npm run dev
```

Frontend runs at `http://localhost:5173`.

## 3. Test
1. Register an account.
2. Log in.
3. Add trusted contacts.
4. Use the location button and grant browser permission.
5. Submit an incident report.
6. Use SOS demo. It stores an in-app alert record only.

## Deployment outline
- MongoDB: create a MongoDB Atlas database and allow your backend host to connect.
- Backend: deploy `server` to Render. Set `MONGODB_URI`, `JWT_SECRET`, `CLIENT_ORIGIN` and `NODE_ENV=production`.
- Frontend: deploy `client` to Vercel. Set `VITE_API_URL` to your deployed backend URL plus `/api`, for example `https://your-api.onrender.com/api`.
- Update `CLIENT_ORIGIN` to the exact deployed frontend origin.
- Never commit `.env` files.
