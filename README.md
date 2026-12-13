<div align="center">
  <img src="docs/banner.svg" alt="HyreVibe — Career management, organized" width="100%" />
</div>

# HyreVibe

A full-stack career management application designed to help job seekers organize applications, maintain career profiles and prepare tailored application documents.

**Status:** In development | **Developer:** [Christann Groves](https://github.com/TheGroveWay)

## Product capabilities

| Capability | Implementation |
| --- | --- |
| Account management | Registration, login and token-protected routes |
| Application tracking | Create, view, update and delete user-owned applications |
| Career profile | Manage candidate information for application documents |
| Cover letters | Keyword matching and rule-based relevance scoring using job descriptions, experience and projects |
| Resume management | Backend endpoints for creating, editing, duplicating and refreshing resumes |
| Dashboard | Dedicated career management interface |

Capabilities are identified from the source; end-to-end behavior has not yet been independently verified.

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

Visit http://localhost:5173. The API health endpoint is http://localhost:5000/. The current client includes local API URLs; deployment will require configuration updates.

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

## Development checks

From `client/`, run `npm run build` to produce a production bundle and `npm run lint` to check the source. The production build passed with the setup above. The current source has three lint errors: two `react-hooks/set-state-in-effect` violations and one `no-useless-assignment` violation.

These checks did not start the API against MongoDB or exercise application flows end to end. Automated backend tests and CI are not yet configured.

## Roadmap

- Configure environment-based API URLs for deployment.
- Add automated authentication and application API tests.
- Validate resume and cover letter workflows end to end.
- Introduce continuous integration and a live demo.
- Add verified application screenshots and accessibility checks.

## Author

**Christann Groves** — Software engineering student and multidisciplinary technology professional, building practical digital solutions across software and business systems.
