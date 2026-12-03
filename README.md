# GodzillaCoder SupportDesk

**COMP229 — Web Application Development | Centennial College**  
**Project Part 1 — Support Ticket Management System**

A full-stack support ticket application for submitting, tracking, editing, and resolving support requests. Users can register, log in, submit tickets, and track their progress. The application also includes an administrator interface for managing tickets and users.

> **Project status:** Coursework first release. The React frontend and Express/MongoDB backend have been integrated. Core ticket CRUD was manually tested. Server-side access restrictions still need improvement before public deployment.

## Features

- **Account registration and login:** JWT-based authentication with hashed passwords.
- **User dashboard:** Ticket totals, status summaries, and recent tickets.
- **Ticket CRUD:** Create, list, view, edit, and delete tickets.
- **Ticket fields:** Title, description, priority (`Low`, `Medium`, `High`) and status (`Open`, `In Progress`, `Resolved`).
- **Ticket search and filtering:** Find requests and filter by status.
- **Admin interface:** View and manage users and tickets, including status changes and account roles.
- **Responsive React UI:** Desktop and smaller-screen layouts.

## Tech stack

| Layer | Technology |
| --- | --- |
| Frontend | React 19, React Router, Vite, Axios, CSS |
| Backend | Node.js, Express, MVC-style controllers/routes/models |
| Database | MongoDB Atlas, Mongoose |
| Authentication | JWT, bcryptjs |
| Workflow | GitHub, feature branches, pull requests, Postman |

## Folder structure

```text
support-ticket-management-system/
├── backend/
│   ├── controllers/     # Business logic
│   ├── middleware/      # JWT middleware
│   ├── models/          # User and Ticket models
│   ├── routes/          # API routes
│   ├── server.js        # Database connection and Express server
│   ├── .env.example     # Safe configuration template
│   └── package.json
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   └── styles/
│   ├── vite.config.js
│   └── package.json
├── package.json         # Runs both frontend and backend
├── package-lock.json
└── README.md
```

## Local setup (Windows / PowerShell)

### Prerequisites

- Node.js and npm compatible with the included Vite version
- Git
- An accessible MongoDB Atlas development database and authorized credentials

### 1. Clone and install

```powershell
git clone https://github.com/varothayan8/support-ticket-management-system.git
cd support-ticket-management-system
npm install
```

The root `postinstall` script installs dependencies for both `backend/` and `frontend/`. If the repository is already cloned, use `git pull origin main` from inside the project instead of cloning again.

### 2. Configure MongoDB and JWT

```powershell
Copy-Item backend\.env.example backend\.env
```

Edit `backend/.env` **locally** with credentials supplied by the team database administrator:

```dotenv
PORT=5000
MONGO_URI=<your MongoDB Atlas connection string>
JWT_SECRET=<long random private secret>
```

**Do not upload or commit `.env`, database credentials, or JWT secrets.** The example file must contain placeholders only. Ensure your IP/network is allowed in MongoDB Atlas as appropriate.

### 3. Start the app

From the project root:

```powershell
npm run dev
```

- Frontend: <http://localhost:5173> (Vite may switch to 5174 when 5173 is in use)
- Backend: <http://localhost:5000>

Wait for `Connected to MongoDB Atlas` and `Server running on port 5000`. The backend starts listening only after connecting to the database. During development, Vite proxies `/api` to port 5000 by default (see `frontend/vite.config.js`).

### Troubleshooting

| Problem | What to check |
| --- | --- |
| Registration fails / Vite `/api` proxy error | Backend process and MongoDB connection must be running; starting only the frontend is insufficient. |
| `querySrv ECONNREFUSED` | Check DNS/SRV resolution, Atlas hostname, network, and Node.js DNS handling. |
| MongoDB authentication/timeout errors | Check Atlas credentials, cluster status, and network access with the database administrator. |
| Vite launches on 5174 | Another process uses port 5173; use the URL printed in the terminal. |

## API endpoints

Protected endpoints expect `Authorization: Bearer <JWT>`.

| Method | Route | Description |
| --- | --- | --- |
| POST | `/api/auth/register` | Register a new regular user |
| POST | `/api/auth/login` | Authenticate and receive a token |
| GET | `/api/auth/signout` | Sign-out response (client removes token) |
| GET | `/api/tickets` | List tickets |
| POST | `/api/tickets` | Create a ticket |
| GET | `/api/tickets/:id` | Retrieve ticket details |
| PUT | `/api/tickets/:id` | Update a ticket |
| DELETE | `/api/tickets/:id` | Delete a ticket |
| GET | `/api/users` | List users |
| GET | `/api/users/:id` | Retrieve a user |
| PUT | `/api/users/:id` | Update a user |
| DELETE | `/api/users/:id` | Delete a user |

Registration always gives new accounts the `user` role regardless of a supplied role field. The first administrator must be provisioned through an authorized database setup process; public registration must not grant admin access.

## Testing and known limitations

**Manual integration checks reported/completed in November 2026:**

- Registered/logged in and accessed the user dashboard locally.
- Created a test support ticket; confirmed it appeared in **My Tickets**.
- Opened ticket details, edited the ticket, and deleted it successfully.

**Remaining testing and security work:**

- Test admin actions and negative authorization scenarios independently.
- Current backend allows authenticated users to retrieve all tickets, individual ticket details, and user listings. Filtering only in the frontend is **not** secure; enforce owner/admin permissions in the backend before public deployment.
- Automated backend tests are not yet configured (`backend/package.json` contains a placeholder test command).
- The application is a course first release and has not been verified as production-ready.

## Team collaboration and contributions

This repository is the collaborative codebase for the **GodzillaCoder** COMP229 project.

| Contribution | GitHub account / evidence |
| --- | --- |
| GitHub repository setup and integration coordination | [varothayan8](https://github.com/varothayan8) |
| Backend implementation | [ValhallaES](https://github.com/ValhallaES) — [PR #1](https://github.com/varothayan8/support-ticket-management-system/pull/1) |
| Frontend implementation | [Lim-Chhay-Khy](https://github.com/Lim-Chhay-Khy) — [PR #3](https://github.com/varothayan8/support-ticket-management-system/pull/3) |
| Backend architecture & DB | [abhjeetsingh000-ship-it](https://github.com/abhjeetsingh000-ship-it) |
| Other team members and roles | Confirm against the signed team contract and [commit history](https://github.com/varothayan8/support-ticket-management-system/commits/main) |

Team members should make their own meaningful commits, work on feature branches, and submit pull requests for review. The assignment requires commits from **every team member**.

---

**Course:** COMP229 — Web Application Development  
**Institution:** Centennial College  
**Project:** Support Ticket Management System — Part 1 / First Release



# GodzillaCoder SupportDesk

**COMP229 — Web Application Development | Centennial College**  
**Project Part 2 — Frontend/Backend Integration and Final Release**

A full-stack support ticket management application for submitting, tracking, editing, and resolving support requests. Users can register, sign in, create tickets, and view ticket status. An administrator interface supports ticket and user management.

> **Project status (December 3, 2026):** Part 2 is in progress. The React frontend and Express/MongoDB backend are integrated. The team reports deployment on Render with MongoDB Atlas, and live sign-in has been checked. The public Landing Page, My Profile page, remaining test evidence, and final documents are still being completed. **Use demo data only:** server-side access controls need further verification and improvement.

## Live application

- **Deployed app:** https://godzilla-supportdesk.onrender.com
- **Sign in:** https://godzilla-supportdesk.onrender.com/login
- **Hosting:** Render (frontend and backend, according to team release status)
- **Cloud database:** MongoDB Atlas
- **CI/CD demonstration:** [Pull Request #5](https://github.com/varothayan8/support-ticket-management-system/pull/5), merged into `main`; a visible release note was added to the login page. Preserve before-and-after deployed-page screenshots as evidence.

The publicly hosted version is a coursework demo, **not a production-hardened service**. Do not submit sensitive tickets or real credentials for demonstration purposes.

## Features

- **Authentication:** User registration and login with JWT and hashed passwords.
- **User dashboard:** Ticket totals, status summaries, and recent tickets.
- **Ticket CRUD:** Create, list, view, edit, and delete support tickets.
- **Ticket fields:** Title, description, priority (`Low`, `Medium`, `High`) and status (`Open`, `In Progress`, `Resolved`).
- **Ticket search and filtering:** Search requests and filter by status.
- **Admin interface:** User and ticket administration, including status and roles.
- **Responsive UI:** React application for desktop and smaller screens.
- **Still pending:** Public Home/Landing page with logo and relevant item list; My Profile page and self-service editing.

## Tech stack

| Layer | Technology |
| --- | --- |
| Frontend | React 19, React Router, Vite, Axios, CSS |
| Backend | Node.js, Express, MVC-style controllers/routes/models |
| Database | MongoDB Atlas, Mongoose |
| Authentication | JWT, bcryptjs |
| Hosting | Render |
| Collaboration | GitHub feature branches, pull requests, Postman |
| Testing (PR pending) | Vitest, React Testing Library, Cypress |

## Folder structure

```text
support-ticket-management-system/
├── backend/
│   ├── controllers/     # Business logic
│   ├── middleware/      # JWT middleware
│   ├── models/          # User and Ticket models
│   ├── routes/          # Express API routes
│   ├── server.js        # Database connection and Express server
│   ├── .env.example     # Configuration template (no real secrets)
│   └── package.json
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   └── styles/
│   ├── vite.config.js
│   └── package.json
├── package.json         # Local frontend/backend runner
├── package-lock.json
└── README.md
```

> This tree describes the current `main` branch. Additional test files in PR #4 are **not yet merged**.

## Local setup (Windows / PowerShell)

### Prerequisites

- Node.js and npm compatible with the repository's Vite version
- Git
- Access to an authorized MongoDB Atlas development database

### 1. Clone and install

```powershell
git clone https://github.com/varothayan8/support-ticket-management-system.git
cd support-ticket-management-system
npm install
```

The root `postinstall` installs both backend and frontend dependencies. In an existing clone, use `git pull origin main` and `npm install` to update it.

### 2. Configure MongoDB and JWT

```powershell
Copy-Item backend\.env.example backend\.env
```

Edit `backend/.env` **locally** using credentials supplied by the team database administrator:

```dotenv
PORT=5000
MONGO_URI=<your MongoDB Atlas development connection string>
JWT_SECRET=<long random private secret>
```

**Never commit `.env`, MongoDB passwords, JWT secrets, or real test passwords.** The `.env.example` file must contain placeholders only. Check Atlas network access and cluster status if connections fail.

### 3. Start the application

Run from the repository root:

```powershell
npm run dev
```

- Frontend: http://localhost:5173 (Vite may choose 5174 if the port is occupied)
- Backend: http://localhost:5000

Wait for the backend to report a successful MongoDB connection and server startup. In local development, Vite proxies `/api` requests to port 5000.

### Troubleshooting

| Problem | What to check |
| --- | --- |
| Registration fails / `/api` proxy error | Confirm backend process and database connection are running |
| `querySrv ECONNREFUSED` | Atlas hostname, DNS/SRV resolution, network and Node.js DNS behavior |
| MongoDB authentication error | Development credentials and Atlas network permissions |
| Frontend runs at port 5174 | Another process is using port 5173; use the Vite URL shown in terminal |

## API endpoints

Protected routes expect `Authorization: Bearer <JWT>`.

| Method | Route | Description |
| --- | --- | --- |
| POST | `/api/auth/register` | Register a regular user |
| POST | `/api/auth/login` | Authenticate and receive a token |
| GET | `/api/auth/signout` | Sign-out response (client removes the token) |
| GET | `/api/tickets` | List tickets |
| POST | `/api/tickets` | Create ticket |
| GET | `/api/tickets/:id` | Ticket details |
| PUT | `/api/tickets/:id` | Update ticket |
| DELETE | `/api/tickets/:id` | Delete ticket |
| GET | `/api/users` | List users |
| GET | `/api/users/:id` | User details |
| PUT | `/api/users/:id` | Update user |
| DELETE | `/api/users/:id` | Delete user |

Public registration forces the `user` role; it does not allow clients to assign themselves admin privileges. Provisioning an administrator requires a controlled team setup procedure.

## Part 2 progress

| Requirement | Current status |
| --- | --- |
| Sign up / sign in | Implemented |
| Authenticated navigation | Implemented; My Profile link pending |
| React ↔ Express integration | Implemented |
| Ticket CRUD | Implemented; manual ticket operations checked earlier |
| Admin user management | Implemented; server-side access control needs review |
| Public Landing page with site logo and item list | Pending; `/` currently redirects to dashboard |
| My Profile page / self-service user editing | Pending |
| Render hosting and MongoDB Atlas | Team reports deployed; live sign-in checked |
| Unit testing | [PR #4](https://github.com/varothayan8/support-ticket-management-system/pull/4) open, screenshots needed |
| Cypress E2E testing | PR #4 open; remove embedded credentials before merge; recording and evidence needed |
| Performance / Lighthouse | Before-and-after measurements pending |
| CI/CD branch → PR → merge → deploy | [PR #5](https://github.com/varothayan8/support-ticket-management-system/pull/5) merged; retain before-and-after deployment screenshots |
| Final External Design Document v3 | Pending, prepared by team separately |
| Product Backlog / Task Board PDF | Pending, prepared by team separately |
| Commits by all group members | Verify in commit history; team reported two members still missing commits |

## Testing and known limitations

### Manual tests

Team members earlier reported successful login and ticket Create, Read, Update, and Delete flows. Screenshots should be labeled as **local** or **deployed** depending on where they were taken. A live sign-in has also been confirmed, but it does not by itself verify every deployed feature.

### Automated tests (not merged as of December 3, 2026)

[PR #4 — Add Vitest unit test and Cypress E2E test](https://github.com/varothayan8/support-ticket-management-system/pull/4) adds:

- `frontend/src/pages/LoginPage.test.jsx` — a Vitest/React Testing Library login-page unit test.
- `frontend/cypress/e2e/ticket-flow.cy.js` — a Cypress login/navigation E2E test.

**Before merging:** remove hardcoded login credentials from the Cypress test, rotate any exposed real password, use private environment-based test configuration, update the branch against `main`, and rerun the tests. Capture the unit-test result screenshot and requested Cypress recording/code/screenshot.

After the testing PR is merged, the frontend tests can be run from `frontend/` using:

```powershell
npx vitest run
npx cypress open
```

The Cypress E2E test also requires a correctly configured running app/backend and a **dedicated non-sensitive test account**. Automated backend tests are not yet configured in `backend/package.json`.

### Security / release limitations

- The current backend's ticket/user read routes need more restrictive owner/admin authorization. Authenticated access alone should not allow users to view another user's tickets or account details.
- Frontend filtering is not a security boundary; enforce authorization on the Express routes and verify negative test cases.
- Check the deployed site for navigation, admin access, ticket CRUD, page refreshes, and API errors before claiming the final release is fully functional.
- Do not use the public coursework demo to store real personal or sensitive information until the above issues are resolved.

## CI/CD and GitHub collaboration

The team uses feature branches and pull requests to integrate contributions into `main`.

1. Branch from the latest `main`.
2. Commit a focused change and open a pull request.
3. Review and test the pull request before merging.
4. Merge into `main` after approval and resolve conflicts when required.
5. Confirm the connected Render deployment rebuilds and the visible change appears on the live URL.
6. Capture screenshots **before and after** deployment and save the PR/commit links.

**Existing demonstration:** [PR #5 — Add final release note to login page](https://github.com/varothayan8/support-ticket-management-system/pull/5) was merged into `main` on December 3, 2026. Final evidence must include the before/after hosted-page screenshots, not just the PR link.

## Team collaboration and contributions

| Contribution | GitHub account / evidence |
| --- | --- |
| Repository management and integration coordination | [varothayan8](https://github.com/varothayan8) |
| Backend implementation and CI/CD demo PR | [ValhallaES](https://github.com/ValhallaES) — [PR #1](https://github.com/varothayan8/support-ticket-management-system/pull/1), [PR #5](https://github.com/varothayan8/support-ticket-management-system/pull/5) |
| React frontend | [Lim-Chhay-Khy](https://github.com/Lim-Chhay-Khy) — [PR #3](https://github.com/varothayan8/support-ticket-management-system/pull/3) |
| Backend architecture/database, proposed test suite | [abhjeetsingh000-ship-it](https://github.com/abhjeetsingh000-ship-it) — [PR #4 (pending)](https://github.com/varothayan8/support-ticket-management-system/pull/4) |
| Remaining team members | Match usernames to the signed team contract and verify meaningful contributions |

All members should contribute their own work through real, attributable commits. Verify the [commit history](https://github.com/varothayan8/support-ticket-management-system/commits/main) before final submission.

## Final submission reminder

The team must submit the final source ZIP (**exclude** `node_modules`, `.env`, and secrets), the EDD v3 PDF, the live site URL, the repository URL, and the final Product Backlog PDF. Keep testing and CI/CD evidence with the team's submission materials. The assignment does not require a separate Part B demonstration video.

---

**Course:** COMP229 — Web Application Development  
**Institution:** Centennial College  
**Project:** Support Ticket Management System — Part 2 / Final Release (in progress)
