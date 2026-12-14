# 🏋️ Galaxy Fitness — Full-Stack Gym & Coaching Platform

<p align="center">
  <a href="https://galaxy-fitness-one.vercel.app/" target="_blank">
    <img src="https://img.shields.io/badge/Live_Demo-00E5FF?style=for-the-badge&logo=vercel&logoColor=060D1A" alt="Live Demo" />
  </a>
  <a href="https://github.com/itsudayy/galaxy-fitness" target="_blank">
    <img src="https://img.shields.io/badge/Repository-0B192C?style=for-the-badge&logo=github&logoColor=FFFFFF" alt="GitHub Repo" />
  </a>
  <img src="https://img.shields.io/badge/React_19-0B192C?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React 19" />
  <img src="https://img.shields.io/badge/Express_5-0B192C?style=for-the-badge&logo=express&logoColor=FFFFFF" alt="Express 5" />
  <img src="https://img.shields.io/badge/MongoDB-0B192C?style=for-the-badge&logo=mongodb&logoColor=47A248" alt="MongoDB" />
  <img src="https://img.shields.io/badge/Stripe-0B192C?style=for-the-badge&logo=stripe&logoColor=635BFF" alt="Stripe" />
</p>

## 📖 Project Overview

**Galaxy Fitness** is a full-stack gym management, fitness coaching, and e-commerce platform built with the MERN stack, Firebase Authentication, and Stripe Checkout. It connects gym members, certified personal trainers, and administrators in one cohesive experience — supporting membership plans, group class enrollments, personal trainer hiring, educational fitness courses, workout articles, and an integrated fitness gear store.

---

## 📸 Screenshot

<p align="center">
  <img src="./assets/preview.jpg" alt="Galaxy Fitness Homepage Screenshot" width="100%" />
</p>

---

## ✨ Key Features

- **Role-Based Dashboards (RBAC):** Dedicated **Member**, **Trainer**, and **Admin** dashboards with secure one-time admin bootstrapping (`/api/auth/bootstrap-admin`).
- **Membership Plans & Subscriptions:** Tiered gym membership plans with automated activation and Stripe Checkout integration.
- **Classes & Personal Trainer Hiring:** Browse scheduled fitness classes, enroll with live capacity tracking, and hire certified trainers directly.
- **Education & Fitness Courses:** Dedicated course catalog (`Courses`, `CourseDetail`) with enrollment tracking and structured fitness assessments.
- **Fitness Store & Shopping Cart:** Browse gym equipment/supplements, manage a persistent cart, and complete purchases via Stripe with dedicated checkout success/cancel flows.
- **Verified Stripe Webhooks:** Server-side webhook listener (`/api/webhook`) ensures memberships, hires, enrollments, and store orders are fulfilled reliably even if the user closes the browser mid-redirect.
- **Admin Management Suite:** Full CRUD panels for Members, Trainers, Classes, Courses, Membership Plans, Packages, and Store Products alongside a live `StatsOverview`.
- **Content & Community Hub:** Interactive `Workouts`, `Explore` topics, `News`, and fitness `Assessment` pages.

---

## 🛠️ Main Technologies Used

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React 19, Vite 8, React Router v7, Tailwind CSS v4, Axios, Lucide React |
| **Backend** | Node.js (ESM), Express 5, Mongoose, MongoDB |
| **Authentication** | Firebase Authentication (Client) + Firebase Admin SDK (Server Token Verification) |
| **Payments** | Stripe Checkout & Stripe Webhooks |
| **Deployment** | Vercel (Frontend & Serverless Backend) |

### 💡 Why These Technologies Were Chosen

- **React 19 + Vite 8 + Tailwind CSS v4:** Delivers instant hot-module replacement during development, rapid utility-first styling across 20+ responsive pages, and fast production bundles.
- **Express 5 + MongoDB (Mongoose):** With 11 interconnected domain models (`User`, `Trainer`, `TrainerHire`, `Class`, `ClassEnrollment`, `Course`, `CourseEnrollment`, `MembershipPlan`, `UserMembership`, `Package`, `Product`), Mongoose schemas provide structured validation while keeping document relationships flexible and fast to iterate on.
- **Firebase Auth + Firebase Admin SDK:** Offloads password hashing, OAuth, and session refresh securely to Firebase while allowing the Express backend to independently verify ID tokens and enforce role-based access control (Member / Trainer / Admin).
- **Stripe Checkout + Webhooks:** Ensures PCI-compliant payment processing without handling raw card details, while webhook verification guarantees atomic server-side fulfillment.

---

## 📦 Dependencies

### Frontend (`frontend/package.json`)
- `react` (`^19.2.8`) & `react-dom` (`^19.2.8`) — UI library
- `react-router-dom` (`^7.18.2`) — Client-side routing & protected routes
- `tailwindcss` (`^4.3.3`) & `@tailwindcss/vite` (`^4.3.3`) — Styling
- `axios` (`^1.19.0`) — HTTP client for API requests
- `firebase` (`^12.17.1`) — Client authentication
- `lucide-react` (`^1.31.0`) — Icon set
- **Dev Dependencies:** `vite` (`^8.2.0`), `@vitejs/plugin-react` (`^6.0.4`), `oxlint` (`^1.75.0`), `@types/react`, `@types/react-dom`

### Backend (`backend/package.json`)
- `express` (`^5.0.1`) — REST API framework
- `mongoose` (`^8.5.2`) — MongoDB ODM
- `firebase-admin` (`^12.3.1`) — Server-side JWT/ID token verification
- `stripe` (`^16.8.0`) — Checkout sessions & webhook signature verification
- `cors` (`^2.8.5`) — Cross-origin resource sharing
- `dotenv` (`^16.4.5`) — Environment variable management

---

## 🚀 Local Setup & Run Guide

### Prerequisites
- **Node.js** `v18+`
- **MongoDB** (local instance or MongoDB Atlas URI)
- **Firebase** project credentials (Web App + Service Account)
- **Stripe** test API keys

### 1. Clone the Repository
```bash
git clone https://github.com/itsudayy/galaxy-fitness.git
cd galaxy-fitness
```

### 2. Configure & Run the Backend
```bash
cd backend
npm install
```
Create a `.env` file in `backend/` (based on `backend/.env.example`):
```env
MONGODB_URI=your_mongodb_connection_string
FIREBASE_PROJECT_ID=your_firebase_project_id
FIREBASE_CLIENT_EMAIL=your_firebase_client_email
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
CLIENT_URL=http://localhost:5173
ADMIN_SECRET=your_one_time_admin_bootstrap_secret
PORT=5000
```
*(Optional)* Seed sample fitness data:
```bash
npm run seed
```
Start the backend development server:
```bash
npm run dev
```

### 3. Configure & Run the Frontend
Open a new terminal:
```bash
cd frontend
npm install
```
Create a `.env` file in `frontend/` (based on `frontend/.env.example`):
```env
VITE_API_URL=http://localhost:5173/api
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
VITE_STRIPE_PUBLISHABLE_KEY=pk_test_...
```
Start the frontend dev server:
```bash
npm run dev
```
Visit **`http://localhost:5173`** in your browser.

---

## 🧩 Challenges Faced & How They Were Solved

1. **Reliable Fulfillment Across Multiple Checkout Types (Memberships, Courses, Trainer Hires, Store Orders)**
   - *Challenge:* Relying only on frontend redirect callbacks after Stripe payment risks missed database updates if a user closes the tab or loses connection.
   - *Solution:* Implemented a dedicated raw-body Stripe Webhook endpoint (`/api/webhook`) verified with `STRIPE_WEBHOOK_SECRET`, using Checkout session metadata to deterministically fulfill memberships, course enrollments, trainer hires, and product orders server-side.
2. **Securing Role-Based Access Across 3 Dashboards (Member, Trainer, Admin)**
   - *Challenge:* Preventing privilege escalation while allowing easy initial setup of the first Admin account on a fresh deployment.
   - *Solution:* Paired Firebase Admin SDK token verification middleware with MongoDB role lookups and built a protected one-time `/api/auth/bootstrap-admin` flow guarded by `ADMIN_SECRET`.
3. **Deploying an Express 5 Backend to Serverless Vercel**
   - *Challenge:* Serverless cold starts can create redundant MongoDB connections and fail on raw-body webhook parsing.
   - *Solution:* Cached the Mongoose connection across invocations and structured `app.js` separately from `local-server.js` so the exact same codebase runs smoothly both locally and on Vercel serverless functions.

---

## 🔗 Live & Relevant Links

- 🌐 **Live Application:** [https://galaxy-fitness-one.vercel.app/](https://galaxy-fitness-one.vercel.app/)
- 💻 **GitHub Repository:** [https://github.com/itsudayy/galaxy-fitness](https://github.com/itsudayy/galaxy-fitness)
- 👤 **Author Portfolio:** [https://uday-barua-portfolio.vercel.app/](https://uday-barua-portfolio.vercel.app/)
- 💼 **LinkedIn:** [https://www.linkedin.com/in/udaybarua](https://www.linkedin.com/in/udaybarua)
- 📫 **Contact:** [udaybarua333@gmail.com](mailto:udaybarua333@gmail.com)
