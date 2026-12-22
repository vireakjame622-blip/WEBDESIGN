# InternLens KH — Full-Stack Student Job & Internship Platform

A complete full-stack web application connecting Cambodian university students with verified tech employers, featuring a **Vanilla JS SPA Frontend**, a **Node.js REST API Backend**, and a **Relational SQLite Database** with real authentication and CV file uploads.

---

## Quick Start (Zero `npm install` Required)

Requires **Node.js v22.5+** (tested on Node `v24.14.0`).

```powershell
npm start
```

Open your browser at:
**`http://127.0.0.1:4000`**

To reset the SQLite database back to clean demo seed data anytime:
```powershell
npm run reset-db
```

---

## Demo Accounts (Password: `password123`)

| Role | Email | Portal |
|---|---|---|
| **Student** | `vireak.jame@student.edu.kh` | Student Dashboard, Find Jobs, Skill-Gap Checker, Profile & CV, Applications, Saved Jobs |
| **Student** | `lam.chikheang@student.edu.kh` | Student Portal |
| **Student** | `teramoto.ken@student.edu.kh` | Student Portal |
| **Student** | `phin.sophanea@student.edu.kh` | Student Portal |
| **Company** | `hr@wingbank.com.kh` | Company Dashboard, Post/Edit Job, Manage Applicants & CV Preview |
| **Admin** | `admin@internlens.kh` | Admin Analytics, Manage Students, Verify Companies, Manage Jobs & Categories |

*(You can also register a brand-new Student or Company account via **Sign Up**, which saves directly into SQLite.)*

---

## Project Structure

- `server.js` — Node.js HTTP server serving the static frontend, uploaded CVs (`/uploads/*`), and REST API (`/api/*`).
- `backend/schema.sql` — Normalized SQLite schema (`users`, `categories`, `companies`, `jobs`, `students`, `saved_jobs`, `applications`).
- `backend/db.js` & `backend/seed.js` — SQLite (`node:sqlite`) connection, auto-seeding, and state queries.
- `backend/auth.js` — Salted `scrypt` password hashing and HMAC-SHA256 JWT tokens.
- `index.html`, `styles.css` — InternLens KH visual system (`#141619`, `#F5F4F0`, `#FFFFFF`, `#BE3F24`, `#D94826`, `#FBEEE9`, `#E4E2DC`, `Plus Jakarta Sans`, `Inter`, `JetBrains Mono`).
- `js/api.js` — Frontend REST API client with automatic offline `localStorage` fallback.
- `js/data.js`, `js/components.js`, `js/app.js`, `js/pages-*.js` — All 5 portals (Public, Student, Company, Admin, Design System).
- `assets/logos/` — 16 official Cambodian partner company logos.
