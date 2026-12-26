# 🛡️ SafeHer – Your Safety, Your Power

<p align="center">
  <img src="https://raw.githubusercontent.com/Akanksha9104/SafeHer/main/safeher/docs/images/Screenshot%202026-12-26%20220617.png" width="150" alt="SafeHer Logo">
</p>

<h3 align="center">A little more prepared. A little more empowered.</h3>

<p align="center">
  A full-stack women’s safety companion built using the MERN stack.
</p>

<p align="center">
  <a href="https://safe-her-ruddy.vercel.app/">🌐 Live Demo</a> •
  <a href="https://github.com/Akanksha9104/SafeHer">💻 GitHub Repository</a>
</p>

---

## 🌸 About SafeHer

**SafeHer** is a women’s safety web application designed to help users organize personal safety information in one place.

It provides a personal safety workspace where users can manage trusted contacts, capture their current location, set safety reminders and maintain incident reports.

The project aims to demonstrate how modern web technologies can be used to build practical, user-friendly safety solutions.

## ✨ Live Application

🚀 **Try SafeHer:** [https://safe-her-ruddy.vercel.app/](https://safe-her-ruddy.vercel.app/)

---

## 📸 Application Preview

### 🔐 Login Page

<p align="center">
  <img src="https://raw.githubusercontent.com/Akanksha9104/SafeHer/main/safeher/docs/images/Screenshot%202026-12-26%20220617.png" width="85%" alt="SafeHer Login Page">
</p>

### 📊 Dashboard

<p align="center">
  <img src="https://raw.githubusercontent.com/Akanksha9104/SafeHer/main/safeher/docs/images/Screenshot%202026-12-26%20220625.png" width="85%" alt="SafeHer Dashboard">
</p>

### 👥 Trusted Contacts

<p align="center">
  <img src="https://raw.githubusercontent.com/Akanksha9104/SafeHer/main/safeher/docs/images/Screenshot%202026-12-26%20220631.png" width="85%" alt="Trusted Contacts">
</p>

### 📍 Location Sharing

<p align="center">
  <img src="https://raw.githubusercontent.com/Akanksha9104/SafeHer/main/safeher/docs/images/Screenshot%202026-12-26%20220650.png" width="85%" alt="Location Sharing">
</p>

### ⏱️ Safety Timer

<p align="center">
  <img src="https://raw.githubusercontent.com/Akanksha9104/SafeHer/main/safeher/docs/images/Screenshot%202026-12-26%20220704.png" width="85%" alt="Safety Timer">
</p>

### 📝 Incident Reports

<p align="center">
  <img src="https://raw.githubusercontent.com/Akanksha9104/SafeHer/main/safeher/docs/images/Screenshot%202026-12-26%20220707.png" width="85%" alt="Incident Reports">
</p>

### ⚙️ Settings

<p align="center">
  <img src="https://raw.githubusercontent.com/Akanksha9104/SafeHer/main/safeher/docs/images/Screenshot%202026-12-26%20220711.png" width="85%" alt="SafeHer Settings">
</p>

---

## 🚀 Key Features

| Feature | Description |
|---|---|
| 🔐 Authentication | User registration and login with hashed passwords and JWT authentication |
| 📊 Dashboard | Centralized personal safety workspace |
| 👥 Trusted Contacts | Add, view, update and delete trusted contacts |
| 📍 Location Sharing | Capture current location using browser geolocation permission |
| ⏱️ Safety Timer | Local countdown timer for journey and check-in reminders |
| 📝 Incident Reports | Create and view personal incident reports |
| 🚨 SOS Demo | Demonstration workflow that records an SOS event in MongoDB |
| ⚙️ Settings | View account information and log out securely |
| 📱 Responsive UI | Clean lavender and purple interface |

---

## 🧰 Tech Stack

### Frontend
- React.js
- Vite
- JavaScript
- HTML5
- CSS3
- Responsive Design

### Backend
- Node.js
- Express.js
- REST APIs
- JWT Authentication
- bcrypt password hashing

### Database
- MongoDB
- Mongoose

### Deployment & Tools
- Git and GitHub
- Vercel – Frontend Hosting
- Render – Backend Hosting
- MongoDB Atlas – Cloud Database
- VS Code

---

## 🏗️ System Architecture

```text
                  SAFEHER APPLICATION
                          |
              +-----------+-----------+
              |                       |
         React Frontend           Express Backend
            (Vercel)                 (Render)
              |                       |
              |                  REST APIs
              |                       |
              +----------->-----------+
                                      |
                                JWT Authentication
                                      |
                                  Mongoose
                                      |
                                  MongoDB
                                (Atlas Cloud)
```

---

## 📂 Project Structure

```text
safeher/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── context/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── .env.example
│
├── server/
│   ├── src/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   └── utils/
│   ├── server.js
│   ├── package.json
│   └── .env.example
│
└── docs/
    └── images/
```

---

## ⚙️ Installation and Setup

### Prerequisites

- Node.js 20+
- MongoDB local instance or MongoDB Atlas account
- Git
- VS Code or another code editor

### 1. Clone the repository

```bash
git clone https://github.com/Akanksha9104/SafeHer.git
cd SafeHer/safeher
```

### 2. Backend Setup

```bash
cd server
npm install
```

Create a `.env` file using `.env.example` and configure:

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_long_random_secret
CLIENT_ORIGIN=http://localhost:5173
```

Start the backend:

```bash
npm run dev
```

Backend URL:

```text
http://localhost:5000
```

### 3. Frontend Setup

Open another terminal:

```bash
cd client
npm install
```

Create a `.env` file using `.env.example` and configure the API URL as required by the frontend:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

---

## ☁️ Deployment

| Component | Platform |
|---|---|
| Frontend | Vercel |
| Backend | Render |
| Database | MongoDB Atlas |
| Source Code | GitHub |

### Deployment Configuration

**Frontend – Vercel**
- Root Directory: `safeher/client`
- Build Command: `npm run build`
- Output Directory: `dist`
- Configure `VITE_API_URL` with the deployed backend API URL.

**Backend – Render**
- Root Directory: `safeher/server`
- Build Command: `npm install`
- Start Command: `npm start`
- Configure `MONGODB_URI`, `JWT_SECRET`, `CLIENT_ORIGIN` and `NODE_ENV`.

---

## 🔒 Security & Privacy

- Passwords are hashed before being stored.
- JWT is used for authenticated access.
- Protected routes restrict access to authenticated users.
- Location is captured only after browser permission is granted.
- Trusted contacts and incident reports are associated with user accounts.
- Environment variables are used for sensitive configuration.

---

## ⚠️ Important Safety Disclaimer

SafeHer is an educational and demonstration MVP, not a certified emergency-response service.

The SOS feature currently records an alert within the application. It does **not** send SMS messages, make phone calls, contact emergency services or guarantee that anyone receives an alert.

The location feature captures location in the browser session; it does not continuously track or broadcast location.

Do not rely on this application as a replacement for emergency services.

---

## 🎯 Future Enhancements

- Real-time SOS notifications using SMS and email providers.
- Live location sharing with trusted contacts.
- Emergency contact notification delivery tracking.
- Interactive map integration.
- Push notifications.
- Improved privacy controls and security testing.
- Mobile application support.

---

## 👩‍💻 Developed By

**Akanksha Kulkarni**

Full Stack Developer | MERN Stack

Built with 💜 and a vision to make personal safety information more accessible.

<p align="center">
  ⭐ If you like this project, consider giving the repository a star!
</p>

<p align="center">
  <a href="https://github.com/Akanksha9104/SafeHer">GitHub Repository</a> •
  <a href="https://safe-her-ruddy.vercel.app/">Live Application</a>
</p>
