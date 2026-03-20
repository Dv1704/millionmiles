# Million Miles Cars

![Application Screenshot](./screenshot.png)

Welcome to **Million Miles Cars**, a full-stack Next.js web application designed to demonstrate robust full-stack engineering, automated background processes, and a premium modern UI. 

This project was built from scratch and serves as a showcase of my technical abilities for engineering interviews.

**Live Deployment (Contabo VPS):** [http://144.91.111.151:3000](http://144.91.111.151:3000)

## 🌟 Key Features

### 1. Automated Data Scraping & Translation
The application features a built-in web scraper powered by **Puppeteer**. 
- It systematically scrapes live car data from Japanese vehicle marketplaces (like carsensor.net).
- An internal translation utility layer automatically maps raw Japanese makes, models, and specifications into structured English data.
- Controlled by a system-level cron job, the scraper runs headless every single night (`0 0 * * *`) to keep the local database fresh with newly listed vehicles.

### 2. Premium "Interview-Worthy" UI/UX
The frontend is heavily customized with a completely bespoke, modern dark-mode aesthetic.
- **Glassmorphism**: Components use highly refined structural blurs (`backdrop-filter`) and delicate borders over a deep slate (`#0f172a`) radial-gradient background.
- **Micro-animations**: Elements feature smooth hover states, image focal zooms (`scale(1.08)`), glowing input rings, and active gradients.
- **Responsive Architecture**: Built intrinsically mobile-first; complex filters and data tables stack fluidly on screens under `768px`.

### 3. Edge-Compatible Authentication
- Secures private API routes and blocks unauthenticated users using JWT tokens (`jose` library).
- Successfully bypasses `jsonwebtoken` crypto limitations on Vercel's Edge Runtime and Next.js NextRequest APIs by leveraging web-standard cryptographic capabilities.

### 4. Robust Database Architecture
- Built on a local persistent **SQLite** database (`better-sqlite3`) managed via the **Prisma ORM**.
- The `cars.db` file is updated exclusively via the automated scraper and read rapidly via Next.js Server API Routes.
- A user table and favorites mapping are maintained efficiently.

## 🛠 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: JavaScript / Node.js
- **Database Operations**: Prisma ORM with SQLite
- **Authentication**: JWT, bcryptjs, jose
- **Scraping**: Puppeteer, Axios
- **Hosting**: Contabo Linux VPS running via PM2

## 🚀 Local Development

1. Clone the repository: `git clone git@github.com:Dv1704/millionmiles.git`
2. Install dependencies: `npm install`
3. Configure environment variables (`.env` with `JWT_SECRET`).
4. Generate Prisma client: `npx prisma generate`
5. Start development server: `npm run dev`
6. Run the scraping tool manually: `npm run scrape`

---
*Designed & Developed for Engineering Interviews.*
