# 🛡️ SafeHer – Your Safety, Your Power

<p align="center">
  <img src="https://img.shields.io/badge/Project-Women's%20Safety-purple?style=for-the-badge" />
  <img src="https://img.shields.io/badge/Stack-MERN-blue?style=for-the-badge" />
  <img src="https://img.shields.io/badge/Status-Live-brightgreen?style=for-the-badge" />
</p>

<p align="center">
  **A little more prepared. A little more empowered.**
  
  A full-stack women’s safety companion built using the MERN stack to help users organize trusted contacts, capture their location, manage safety reminders and document incidents in one place.
</p>

<p align="center">
  🌐 **Live Demo:** [https://safe-her-ruddy.vercel.app/](https://safe-her-ruddy.vercel.app/)
  <br/>
  💻 **Source Code:** [GitHub Repository](https://github.com/Akanksha9104/SafeHer)
</p>

---

## 📌 Table of Contents

- [Overview](#-overview)
- [Live Application](#-live-application)
- [Screenshots](#-screenshots)
- [Features](#-features)
- [Technology Stack](#-technology-stack)
- [Application Architecture](#-application-architecture)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [Environment Variables](#-environment-variables)
- [Deployment](#-deployment)
- [Future Improvements](#-future-improvements)
- [Safety Disclaimer](#-safety-disclaimer)
- [Author](#-author)

---

## 🌸 Overview

**SafeHer** is a women’s safety companion application designed to provide a centralized digital space for personal safety information.

The application allows users to create an account, maintain trusted contacts, capture their current location, use a safety countdown timer and save incident reports.

It focuses on providing an accessible, responsive and easy-to-use interface while demonstrating full-stack web development concepts such as authentication, REST APIs, database operations and deployment.

## 🌐 Live Application

<p align="center">
  <a href="https://safe-her-ruddy.vercel.app/">
    <img src="https://img.shields.io/badge/OPEN%20SAFEHER-Live%20Demo-8A2BE2?style=for-the-badge&logo=vercel&logoColor=white" />
  </a>
</p>

**Frontend:** Vercel  
**Backend:** Render  
**Database:** MongoDB Atlas

---

## 🖥️ Screenshots

### 1. Login Page

<p align="center">
  <img src="docs/images/login.png" alt="SafeHer Login Page" width="90%" />
</p>

*Secure user authentication with a clean and responsive interface.*

### 2. Dashboard

<p align="center">
  <img src="docs/images/dashboard.png" alt="SafeHer Dashboard" width="90%" />
</p>

*Centralized dashboard providing access to the application's safety features.*

### 3. Trusted Contacts

<p align="center">
  <img src="docs/images/trusted-contacts.png" alt="SafeHer Trusted Contacts" width="90%" />
</p>

*Add, view, edit and manage trusted emergency contacts.*

### 4. Location Sharing

<p align="center">
  <img src="docs/images/location-sharing.png" alt="SafeHer Location Sharing" width="90%" />
</p>

*Capture current location using browser geolocation permission.*

### 5. Location Map

<p align="center">
  <img src="docs/images/map.png" alt="SafeHer Location Map" width="90%" />
</p>

*Location coordinates and map access.*

### 6. Safety Timer

<p align="center">
  <img src="docs/images/safety-timer.png" alt="SafeHer Safety Timer" width="90%" />
</p>

*A countdown timer designed to support personal check-in reminders.*

### 7. Incident Reports

<p align="center">
  <img src="docs/images/incident-reports.png" alt="SafeHer Incident Reports" width="90%" />
</p>

*Record and manage personal safety-related incidents.*

### 8. Settings

<p align="center">
  <img src="docs/images/settings.png" alt="SafeHer Settings" width="90%" />
</p>

*Manage account information and log out securely.*

---

## ✨ Features

| Feature | Description |
|---|---|
| 🔐 User Authentication | Registration and login using hashed passwords and JWT authentication. |
| 📊 Dashboard | Centralized overview of the user's safety workspace. |
| 👥 Trusted Contacts | Create, view, update and delete trusted contacts. |
| 📍 Location Sharing | Capture current geographical coordinates through browser permission. |
| ⏱️ Safety Timer | Countdown timer for personal journey and check-in reminders. |
| 📝 Incident Reports | Create and view personal incident reports. |
| 🚨 SOS Demo | Demonstration workflow that records an SOS event in the database. |
| ⚙️ Account Settings | View account information and log out. |
| 📱 Responsive UI | Lavender and purple themed interface designed for different screen sizes. |

---

## 🧰 Technology Stack

### Frontend

<p>
  <img src="https://skillicons.dev/icons?i=react,vite,js,html,css" />
</p>

- React.js – Component-based user interface
- Vite – Frontend development and build tool
- JavaScript – Application functionality
- HTML5 – Application structure
- CSS3 – Styling and responsive layouts

### Backend

<p>
  <img src="https://skillicons.dev/icons?i=nodejs,express" />
</p>

- Node.js – Server-side JavaScript runtime
- Express.js – REST API development
- JWT – Authentication and authorization
- bcrypt – Password hashing

### Database

<p>
  <img src="https://skillicons.dev/icons?i=mongodb" />
</p>

- MongoDB – NoSQL database
- Mongoose – MongoDB object modeling
- MongoDB Atlas – Cloud database hosting

### Tools & Deployment

<p>
  <img src="https://skillicons.dev/icons?i=git,github,vscode,vercel" />
</p>

- Git & GitHub – Version control and source code management
- VS Code – Development environment
- Render – Backend deployment
- Vercel – Frontend deployment
- MongoDB Atlas – Cloud database hosting

---

## 🏗️ Application Architecture

```mermaid
flowchart TD
    A[User] --> B[React + Vite Frontend]
    B --> C[Express REST API]
    C --> D[JWT Authentication]
    C --> E[Mongoose]
    E --> F[(MongoDB Atlas)]
    B --> G[Browser Geolocation API]
    B --> H[Safety Timer]
```

### Application Workflow

1. User registers or logs in.
2. Backend validates credentials and issues a JWT.
3. Frontend accesses protected application features.
