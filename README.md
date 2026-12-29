# PGMate AI — Week 2 Frontend Skeleton

AI-assisted PG & hostel management platform for owners, tenants, and caretakers.

- **Intern:** Naitik Kukreti (`TBI-26200799`)
- **Domain:** AI-Assisted Full Stack Web Development (FSD)
- **Milestone:** Week 2 of 10 — Frontend Foundations
- **Repository:** https://github.com/Naitik-Kukreti/WIP_PGMATE-AI
- **Submission File:** `W2_FS_TBI-26200799.pdf` (due Sunday, January 3, 2027, 11:59 PM IST)

## Folder Structure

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

## Run Locally

Requires **Node.js (LTS v18/v20+)** and **npm**.

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser and verify mobile responsiveness using Chrome DevTools device toolbar (iPhone / Pixel preset — no horizontal scroll, clean wrapping).

## Production Build & Lint Check

```bash
npm run lint
npm run build
```

## Recommended 3 Conventional Commits (Deliverable 3)

Requires **Git** connected to `https://github.com/Naitik-Kukreti/WIP_PGMATE-AI`.

```bash
# Commit 1: Project bootstrap
git init
git branch -M main
git remote add origin https://github.com/Naitik-Kukreti/WIP_PGMATE-AI.git
git add package.json next.config.mjs jsconfig.json postcss.config.mjs tailwind.config.js .eslintrc.json .gitignore app/globals.css app/layout.jsx README.md
git commit -m "chore: bootstrap Next.js app with App Router and Tailwind CSS"

# Commit 2: Reusable UI components
git add components/
git commit -m "feat: add Navbar, Hero, Card, and Footer components"

# Commit 3: App Router pages + wireframes
git add app/page.jsx app/dashboard/ app/tenants/ app/login/ wireframes/ docs/
git commit -m "feat: set up page routing with Dashboard, Tenants, and Login shells"

git push -u origin main
```

## Next Steps for Final Submission PDF

1. Import the 6 SVGs from `wireframes/` into Figma, set Share access to **"Anyone with the link can view"**, and copy the link.
2. Run the app locally and capture the 3 required screenshots:
   - Desktop Home (`1920×1080` or full-screen browser)
   - Mobile Home (Chrome DevTools iPhone/Pixel preset)
   - One other page (`/dashboard` or `/tenants`)
3. Push the 3 conventional commits to GitHub and screenshot the **Commits** page.
4. Open `docs/W2_FS_TBI-26200799.html`, fill in your hours spent, Figma public link, and screenshot images, then **Print → Save as PDF** as `W2_FS_TBI-26200799.pdf` (single PDF under 15 MB).
