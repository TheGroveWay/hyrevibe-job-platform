<div align="center">
  <img src="docs/banner.svg" alt="HyreVibe — Career management, organized" width="100%" />
</div>

# HyreVibe

## Overview

A full-stack career management application designed to help job seekers organize applications, maintain career profiles and prepare tailored application documents.

**Status:** Hosted functional prototype — testing in progress · **Focus:** Full-stack engineering, REST APIs and career technology

## Project background

HyreVibe was originally maintained in my academic project workspace at Centennial College. I subsequently moved it into my personal GitHub repository to consolidate my engineering work and present a cohesive professional portfolio, while continuing to develop and refine the application independently.

## Core capabilities

| Capability | Implementation |
| --- | --- |
| Account management | Registration, login and token-protected routes |
| Application tracking | Create, view, update and delete user-owned applications |
| Career profile | Manage candidate information for application documents |
| Cover letters | Keyword matching and rule-based relevance scoring using job descriptions, experience and projects |
| Resume management | Backend endpoints for creating, editing, duplicating and refreshing resumes |
| Dashboard | Dedicated career management interface |

Capabilities are identified from the source. Automated API integration checks cover core registration, login, ownership, application CRUD and document operations. Live browser workflows are still being validated.

## Hosted demo

[Open HyreVibe](https://hyrevibe.onrender.com/) — hosted on Render, with MongoDB Atlas. This is a development prototype; use fictional data only. Free backend instances can sleep and take time to wake.

## Technology stack

- **Frontend:** React, Vite, Bootstrap, Axios, React Router
- **Backend:** Node.js, Express
- **Database:** MongoDB, Mongoose
- **Authentication:** JWT, bcryptjs

## Architecture

```mermaid
flowchart LR
  Client["React / Vite client"] -->|HTTPS in production / HTTP locally| API["Express REST API"]
  API --> Auth["Authentication middleware"]
  Auth --> Features["Application, cover letter and resume controllers"]
  Features --> DB[("MongoDB")]
```

## Local setup

Use **Node.js 22.13.0 or later in the 22.x line**, npm, and a reachable MongoDB instance. A clean install of both packages and the client production build were verified on Linux with **Node.js 22.13.0 and npm 11.21.3**.

```bash
git clone https://github.com/TheGroveWay/hyrevibe-job-platform.git
cd hyrevibe-job-platform/server
npm ci
```

Copy `server/.env.example` to `server/.env`, then configure:

| Variable | Purpose |
| --- | --- |
| PORT | API port (default 5000) |
| MONGODB_URI | MongoDB connection string |
| CLIENT_URL | Allowed frontend origin (default http://localhost:5173) |
| JWT_SECRET | Long, random signing secret |

Never commit real credentials.

Start the API:

```bash
npm run dev
```

In a second terminal, from the repository root:

```bash
cd client
npm ci
npm run dev
```

Visit http://localhost:5173. The API health endpoint is http://localhost:5000/. Set `VITE_API_BASE_URL` in `client/.env` to the deployed API URL including `/api`; the local default is shown in `client/.env.example`.

## API areas

- `/api/auth` — authentication and account operations
- `/api/applications` — application tracking
- `/api/cover-letters` — cover letter operations
- `/api/resumes` — resume operations

## Project layout

```text
client/
  src/
    components/
    pages/
    services/
    styles/
server/
  config/
  controllers/
  middleware/
  models/
  routes/
  utils/
docs/
```

## Testing & quality

From `client/`, run `npm run build` to produce a production bundle and `npm run lint` to check the source. The production build passed with the setup above. The three previously identified lint errors were fixed; the client build and lint checks passed.

Separate database-backed CI integration checks passed; live browser acceptance testing remains in progress. Run `node --test test/*.test.js` from `server/`. GitHub Actions runs frontend build and lint plus backend checks. The database-backed integration test requires `TEST_MONGODB_URI` pointing to an isolated local MongoDB server with no path; it creates and removes a unique test database.

## Roadmap

- Extend automated API integration coverage and verify live browser workflows.
- Validate resume and cover letter workflows end to end.
- Complete live browser acceptance testing before promoting the hosted demo.
- Add verified application screenshots and accessibility checks.

## Demo setup

Set up a dedicated demo-only MongoDB deployment. The seed utility always targets the database named `hyrevibe-demo`; do not point it at a production deployment. Set `DEMO_SEED_CONFIRM=hyrevibe-demo`, `DEMO_PASSWORD` (minimum 12 characters), and `MONGODB_URI` in the server environment, then run `node scripts/seed-demo.js` from `server/`. It creates the fictional user `portfolio.demo@example.invalid` and sample applications. Do not share the credentials of a real account. Configure the running API to use the same demo database.
---

**Christann Groves** · Software Engineering Technology student & multidisciplinary technology professional · [Portfolio](https://github.com/TheGroveWay)
