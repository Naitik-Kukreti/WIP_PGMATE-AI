# PGMate AI

An AI-powered PG and hostel management platform.

**One-line pitch:** PGMate AI helps PG owners manage tenants, rent, complaints, maintenance, and mess feedback through one intelligent web application.

- **Intern:** Naitik Kukreti (`TBI-26200799`)
- **Domain:** AI-Assisted Full Stack Web Development (FSD)
- **Milestone:** Week 2 of 10 — Frontend Foundations
- **Repository:** https://github.com/Naitik-Kukreti/WIP_PGMATE-AI
- **Submission File:** `W2_FS_TBI-26200799.pdf` (due Sunday, January 3, 2027, 11:59 PM IST)

## 1. Problem Statement

Many PG and hostel owners in India manage their operations through WhatsApp messages, notebooks, and spreadsheets. This creates problems:

- Difficulty tracking rent payments.
- Complaints getting lost in WhatsApp groups.
- No organised maintenance tracking.
- Difficulty managing tenant information.
- No proper system for collecting mess feedback.

PGMate AI brings everything into one platform.

## 2. Five Core Features

1. **Smart Tenant Management** — Manage tenant profiles, room allocation, check-in and check-out details.
2. **Rent Management** — Track monthly rent, pending payments, payment history, and due dates.
3. **AI Complaint Manager** — AI reads complaints in Hindi or English, categorises them, and assigns priority.
4. **Mess Feedback System** — Students rate meals and submit feedback. Owners see ratings and common complaints.
5. **AI Owner Dashboard** — Summarises pending complaints, rent collection, occupancy, and common tenant concerns.

## 3. Folder Structure (Week 2 Frontend Skeleton)

```text
WIP/
├── app/
│   ├── globals.css          # Tailwind CSS directives & base overflow guard
│   ├── layout.jsx           # Root layout & metadata
│   ├── page.jsx             # / (Home: Navbar, Hero, 3 feature Cards, Footer)
│   ├── dashboard/page.jsx   # /dashboard (Owner dashboard placeholder)
│   ├── tenants/page.jsx     # /tenants (Tenant & room allocation table placeholder)
│   └── login/page.jsx       # /login (Role-based Login/Signup placeholder)
├── components/
│   ├── Navbar.jsx           # Logo, 4 nav links, profile icon, mobile menu
│   ├── Hero.jsx             # Headline, subheadline, CTAs, dashboard preview
│   ├── Card.jsx             # Reusable card (title, description, image, action)
│   └── Footer.jsx           # Quick links, © 2026 PGMate AI, social icons
├── wireframes/              # 6 lo-fi greyscale SVG wireframes (1440×1024)
│   ├── 1_Home.svg
│   ├── 2_Dashboard.svg
│   ├── 3_Tenants_List.svg
│   ├── 4_Login_Signup.svg
│   ├── 5_AI_Complaint_Manager.svg
│   ├── 6_Settings.svg
│   └── PGMate_AI_LoFi_Wireframes_SVGs.zip
├── docs/
│   └── W2_FS_TBI-26200799.html  # Print-to-PDF submission document template
├── package.json
├── tailwind.config.js
├── postcss.config.mjs
├── next.config.mjs
├── jsconfig.json
└── .eslintrc.json
```

## 4. Run Locally

Requires **Node.js (LTS v18/v20+)** and **npm**.

```bash
npm install
npm run dev
```

*(On Windows PowerShell where script execution is restricted, use `npm.cmd install` and `npm.cmd run dev`.)*

Open `http://localhost:3000` in your browser and verify mobile responsiveness using Chrome DevTools device toolbar (iPhone / Pixel preset — no horizontal scroll, clean wrapping).

## 5. Production Build & Lint Check

```bash
npm run lint
npm run build
```

## 6. Next Steps for Final Submission PDF

1. Run the app locally and capture the 3 required screenshots:
   - Desktop Home (`1920×1080` or full-screen browser)
   - Mobile Home (Chrome DevTools iPhone/Pixel preset)
   - One other page (`/dashboard` or `/tenants`)
2. Screenshot the GitHub **Commits** page showing your Week 2 commits.
3. Open `docs/W2_FS_TBI-26200799.html`, add the screenshots, and **Print → Save as PDF** as `W2_FS_TBI-26200799.pdf` (single PDF under 15 MB).
