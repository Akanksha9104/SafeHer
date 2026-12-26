<div align="center">

# 🛡️ SafeHer

### Your Safety, Your Power.

**A personal safety companion designed to help women stay prepared, connected, and informed.**

[![Live Demo](https://img.shields.io/badge/Live-Demo-8A2BE2?style=for-the-badge&logo=vercel&logoColor=white)](https://safe-her-ruddy.vercel.app/)
[![GitHub](https://img.shields.io/badge/GitHub-Repository-black?style=for-the-badge&logo=github)](https://github.com/Akanksha9104/SafeHer)
[![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Node](https://img.shields.io/badge/Node.js-Backend-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)

<br/>

<img src="docs/images/Screenshot%202026-12-26%20220617.png" width="850" alt="SafeHer Login Page"/>

</div>

---

## 📌 Table of Contents

- [About the Project](#-about-the-project)
- [Live Application](#-live-application)
- [Features](#-key-features)
- [Application Preview](#-application-preview)
- [Technology Stack](#-technology-stack)
- [Project Architecture](#-project-architecture)
- [Getting Started](#-getting-started)
- [Environment Variables](#-environment-variables)
- [Deployment](#-deployment)
- [Future Enhancements](#-future-enhancements)
- [Safety Disclaimer](#-safety-disclaimer)
- [Author](#-author)

---

## 💜 About the Project

SafeHer is a full-stack women’s safety companion application developed using the MERN stack.

The application provides a centralized personal safety workspace where users can manage trusted contacts, capture their current location, maintain incident records, and use a safety timer.

The goal is to make essential personal safety tools accessible through a simple, responsive, and user-friendly interface.

**Our Vision:** Empower women with accessible digital tools that support awareness, preparedness, and personal safety.

---

## 🌐 Live Application

🚀 **Explore SafeHer:**  
https://safe-her-ruddy.vercel.app/

The application is deployed using:

- **Frontend:** Vercel
- **Backend:** Render
- **Database:** MongoDB Atlas

---

## ✨ Key Features

| Feature | Description |
|---|---|
| 🔐 Authentication | Secure registration and login using hashed passwords and JWT |
| 🏠 Dashboard | Centralized personal safety workspace |
| 👥 Trusted Contacts | Add, edit, view, and delete emergency contacts |
| 📍 Location Sharing | Capture current geographical coordinates using browser permission |
| ⏱️ Safety Timer | Countdown timer for personal check-in reminders |
| 📝 Incident Reports | Create and manage personal incident records |
| 🚨 SOS Demo | Demonstration workflow that records an in-app alert |
| ⚙️ Settings | View account information and log out securely |
| 📱 Responsive UI | Clean and responsive lavender-purple interface |

---

## 🖥️ Application Preview

### 1. Login Page

Secure login interface for registered users.

![SafeHer Login](docs/images/Screenshot%202026-12-26%20220617.png)

### 2. Dashboard

A centralized overview of personal safety tools, quick actions, and recent activity.

![SafeHer Dashboard](docs/images/Screenshot%202026-12-26%20220625.png)

### 3. Trusted Contacts

Manage your personal trusted circle by adding, editing, and deleting contacts.

![Trusted Contacts](docs/images/Screenshot%202026-12-26%20220631.png)

### 4. Location Sharing

Capture your current location through browser geolocation permission and view coordinates.

![Location Sharing](docs/images/Screenshot%202026-12-26%20220650.png)

### 5. Safety Timer

Use a countdown timer as a personal journey or check-in reminder.

![Safety Timer](docs/images/Screenshot%202026-12-26%20220704.png)

### 6. Incident Reports

Record personal safety concerns and maintain incident reports within your account.

![Incident Reports](docs/images/Screenshot%202026-12-26%20220707.png)

### 7. Settings

View account details and manage your session.

![Settings](docs/images/Screenshot%202026-12-26%20220711.png)

---

## 🛠️ Technology Stack

### Frontend

[![React](https://img.shields.io/badge/React-20232A?style=flat&logo=react&logoColor=61DAFB)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat&logo=vite&logoColor=white)](https://vite.dev/)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)

### Backend

[![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express.js-000000?style=flat&logo=express&logoColor=white)](https://expressjs.com/)
[![JWT](https://img.shields.io/badge/JWT-000000?style=flat&logo=jsonwebtokens&logoColor=white)](https://jwt.io/)
[![Bcrypt](https://img.shields.io/badge/Password_Hashing-Security-green?style=flat)](https://www.npmjs.com/package/bcryptjs)

### Database

[![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=flat&logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![Mongoose](https://img.shields.io/badge/Mongoose-880000?style=flat)](https://mongoosejs.com/)

### Tools & Deployment

[![Git](https://img.shields.io/badge/Git-F05032?style=flat&logo=git&logoColor=white)](https://git-scm.com/)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=flat&logo=github&logoColor=white)](https://github.com/)
[![Vercel](https://img.shields.io/badge/Vercel-000000?style=flat&logo=vercel&logoColor=white)](https://vercel.com/)
[![Render](https://img.shields.io/badge/Render-46E3B7?style=flat&logo=render&logoColor=black)](https://render.com/)

---

## 🏗️ Project Architecture

```text
SafeHer/
│
├── safeher/
│   │
│   ├── client/                 # React + Vite frontend
│   │   ├── src/
│   │   ├── public/
│   │   ├── package.json
│   │   └── .env.example
│   │
│   ├── server/                 # Node + Express backend
│   │   ├── src/
│   │   │   ├── middleware/
│   │   │   ├── models/
│   │   │   ├── routes/
│   │   │   └── utils/
│   │   ├── server.js
│   │   ├── package.json
│   │   └── .env.example
│   │
│   ├── docs/
│   │   └── images/             # Application screenshots
│   │
│   └── README.md
│
└── .gitignore
