# WhatsUp — Philippine Civic, Hazard & Utility Monitor

A full-stack civic awareness and real-time hazard monitoring platform for the Philippines, built with **Angular 21 (SSR + Tailwind CSS v4 + Leaflet)** and a **Node.js / Express + Firebase Functions** backend. Aggregates live weather, earthquake, fire, utility interruption, LGU official, emergency hotline, community incident, and energy advisory data into a single map-driven dashboard.

---

## ✨ Key Features

- **Interactive Civic & Hazard Map (`/map`)**: Geospatial visualization powered by Leaflet & Turf.js showing hazards, active fire alerts, scheduled utility interruptions, and community reports.
- **Live Hazard & Weather Feeds (`/hazards`)**: Integrates PAGASA weather advisories, PHIVOLCS seismic updates, air quality (IQAir / OpenAQ), and NASA FIRMS fire hotspots.
- **Fire Incident Monitor (`/fire`)**: Real-time RSS & news aggregation with date filtering and keyword matching for Philippine fire incidents.
- **Utility Interruption Tracker (`/utilities`)**: Aggregates scheduled & ongoing power (Meralco) and water service interruptions with current/upcoming date filtering.
- **Local Government & Officials Directory (`/officials`)**: Searchable PSGC/DILG/LGU civic directory.
- **Emergency Response (`/emergency`)**: Quick access to national and local emergency hotlines & advisories.
- **Community Reports (`/community`)**: Citizen-submitted local incident reports backed by Firestore.
- **Push Notifications (`/notifications`)**: Firebase Cloud Messaging (FCM) topic subscriptions and background update checks.
- **Energy Agent (`/energy` & `projects/energy-agent`)**: Dedicated energy monitoring & advisory module with Angular SSR support.

---

## 🏗️ Tech Stack

| Layer | Technologies |
|-------|--------------|
| **Frontend** | Angular 21, Angular SSR, TypeScript 5.9, Tailwind CSS v4, Leaflet, Turf.js, Firebase Web SDK |
| **Backend API** | Node.js 20, Express 5, Firebase Admin SDK, Firebase Cloud Functions, Helmet, CORS, Node-Cache |
| **Deployment** | Firebase Hosting (`firebase.json`), Firebase Functions, Render (`render.yaml`) |

---

## 🚀 Quick Start

### Prerequisites
- Node.js 20+ & npm 11+

### 1. Backend Setup
```bash
cd backend
npm install
cp .env.example .env
```
Edit `backend/.env` with your Firebase Admin credentials and optional API keys (the server starts gracefully with stubs if Firebase credentials are omitted).

Start the API server:
```bash
npm start
```
The API listens on `http://localhost:3000`.

### 2. Frontend Setup
From the repository root:
```bash
npm install
npm start
```
Open `http://localhost:4200` in your browser.

### 3. Build & Test
```bash
# Production build
npm run build

# Unit tests (Vitest)
npm test
```

---

## 🔌 API Endpoints

| Prefix | Purpose |
|--------|---------|
| `GET /` | Health check |
| `/api/hazards` | Weather, earthquake, air quality & hazard feeds |
| `/api/fire` | Fire incident alerts & RSS feeds |
| `/api/utilities` | Power & water utility interruptions |
| `/api/lgu` | Philippine LGU & elected officials lookup |
| `/api/emergency` | Emergency contacts & advisories |
| `/api/community` | Community incident reports |
| `/api/notifications` | Push notification subscriptions |
| `/api/energy` | Energy status & advisory data |

---

## 📁 Project Structure

```text
whatsup/
├── src/                      # Main Angular 21 civic dashboard application
├── projects/
│   └── energy-agent/         # Standalone Energy Agent Angular SSR workspace project
├── backend/
│   ├── server.js             # Express API server & Firebase Functions entry
│   ├── routes/               # Modular REST API routes
│   ├── services/             # Data aggregation, RSS parsers & scheduled update checker
│   ├── firebaseConfig.js     # Firebase Admin initialization with local stub fallback
│   └── .env.example          # Environment variable template
├── firebase.json             # Firebase Hosting & Functions configuration
├── render.yaml               # Render deployment blueprint
└── proxy.conf.json           # Angular dev server API proxy configuration
```
