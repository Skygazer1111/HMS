# Hospital Management System Roadmap

## 1) Project Setup
- Initialize repo with root folders: /backend, /frontend, /shared (optional types/interfaces), and /docs for notes.
- Add top-level README with architecture overview and scripts.
- Configure Node versions (e.g., .nvmrc) and editorconfig/prettier/eslint to keep consistent formatting.
- Create env templates: /backend/.env.example (MONGO_URI=mongodb://localhost:27017/hospitalDB, PORT=5000) and /frontend/.env.example (VITE_API_BASE=http://localhost:5000).

## 2) Backend Foundation (Node + Express + Mongoose)
- Initialize backend package.json; add TypeScript (optional), ts-node-dev/nodemon, dotenv, express, mongoose, cors, morgan.
- Set up app entry (src/server.js or src/index.ts) with Express, JSON body parsing, CORS, logging, and error handler middleware.
- Create Mongo connection helper (src/config/db.js) targeting hospitalDB; add retry + process exit on failure.
- Define centralized error handler and 404 handler.

## 3) Data Models (MongoDB Collections)
- Create schemas with refs:
  - Patient: name, age, gender, disease, contact, admitted, doctor (ref Doctor), department (ref Department).
  - Doctor: name, specialization, experience, department (ref Department), available.
  - Department: name, floor, head.
  - Appointment: patient (ref Patient), doctor (ref Doctor), date, time, status.
  - Bill: patient (ref Patient), amount, paymentStatus, mode.
- Add schema options: timestamps, toJSON with virtuals, minimal validation (required fields, enums for status/payment if desired).

## 4) Routes & Controllers (REST as specified)
- Set up routers under /api:
  - /patients: GET all (+search by name/diagnosis query), POST create, DELETE delete-all, GET by id (populate doctor/department names).
  - /doctors: GET all, POST create.
  - /departments: GET all, POST create.
  - /appointments: GET all (populate patient, doctor), POST create.
  - /bills: GET all (populate patient), POST create.
- Implement controllers with async/await, validation, and consistent response shapes. Use populate where needed.
- Add middleware for async errors (wrap) and input validation (basic checks).

## 5) Seeding Script
- Create /backend/scripts/seed.js that connects to hospitalDB, clears collections, inserts:
  - 3 departments, 5 doctors (linked to departments), 20 patients (with doctor/department refs), 10 appointments, 10 bills.
- Use realistic mock data (dates in near future/past). Ensure referential integrity when building docs.
- Add npm script: "seed": "node scripts/seed.js".

## 6) Testing & Quality
- Add lightweight tests (Jest or vitest) for controllers/services (happy path + error cases) and model validation.
- Add supertest suite for key endpoints (patients CRUD, appointments GET with populate).
- Configure lint + format scripts; add pre-commit hook (lint + test) optionally.

## 7) Frontend Foundation (React)
- Use Vite + React; set base URL from env. Install axios/react-query or fetch wrapper, react-router-dom, component library (optional) and utility CSS (Tailwind or custom CSS modules).
- Set global theme: light blue background, cards with shadows, nav bar, table styles, and side drawer layout.
- Create layout shell with nav links (Dashboard, Patients, Doctors, Appointments).

## 8) Frontend Data Layer
- Create API client in /frontend/src/api with baseURL from env; services for patients, doctors, departments, appointments, bills.
- Add hooks (e.g., usePatients, useDoctors) using react-query for caching, loading/error states.
- Define shared types/interfaces for backend models (mirror schemas minus internals).

## 9) Pages & UI
- Dashboard: fetch counts for patients, doctors, appointments; display stat cards.
- Patients: form to add patient (fields + doctor/department dropdowns), search bar, delete-all button. Display table + card grid. On row/card click, open side drawer with full details and populated doctor/department names.
- Doctors: form to add doctor; list doctors with specialization, department, availability.
- Appointments: form with patient + doctor dropdowns and date/time; list with populated names and status.
- (Optional) Bills: list and add bill form showing patient name.

## 10) Advanced Features & UX
- Ensure populate is used for doctor/department/patient displays (no raw IDs shown).
- Search patients by name or disease (client filters or server query param q=).
- Side drawer animation and close control; responsive layout for mobile.
- Error + empty states for lists; loading skeletons for better UX.

## 11) Integration & Wiring
- Connect frontend forms to backend endpoints; handle validation errors gracefully.
- After mutations (create/delete), invalidate queries to refresh lists.
- Add basic status badges (appointment status, patient admitted state, doctor availability).

## 12) Deployment & Dev Experience
- Add concurrently script to run backend (port 5000) and frontend (port 5173) in dev from root.
- Production: build frontend and serve via backend static if desired, or deploy separately (e.g., Render/Netlify + Atlas).
- Document setup in README: install, env, run dev, seed, test, build, deploy.

## 13) Stretch Goals (optional)
- Authentication (JWT) and role-based access.
- Pagination for large lists; sorting.
- File uploads (patient docs) and audit logs.
- Monitoring (winston logs, healthcheck route /health, uptime monitors).
