# GodzillaCoder SupportDesk – Part 2 frontend update

Keep your existing Express backend; this archive replaces only the frontend. The original logo, style, ticket pages and API client are preserved.

## Run locally (Windows / VS Code)
1. Extract this ZIP. Open the extracted `godzillacoder-frontend` folder (the folder containing package.json).
2. In a separate terminal start your team's existing backend on port 5000, following its README. Use an isolated test database for testing.
3. In the frontend terminal run `npm ci` and `npm run dev`. Open http://localhost:5173. If your backend uses a different port, copy `.env.example` to `.env` and set `VITE_BACKEND_URL`.
4. Run `npm test` for the included frontend helper unit tests. Run `npm run build` for a production build.
5. Cypress is intentionally not added to the original lockfile because dependencies cannot be installed in the authoring environment. Run `npm install -D cypress` and then `npm run test:e2e` with the frontend and backend running. Commit the resulting package and lockfile changes. The test creates and deletes a disposable account and ticket; never run on production. Review test artifacts in cypress/videos and capture screenshots of the results. AI Cypress recording required by the professor is a separate task; the supplied conventional Cypress spec does not claim to be an AI recording.

## Changes
- `/`: public landing page with logo, sign-up/sign-in, privacy notice; authenticated `/home` shows the real ticket list.
- `/profile`: retrieve, update name/email/password, delete own account; update local session display.
- `/users`: regular users see their own account; admin can list, view, edit and delete other accounts; registration creates users. Admin-only role changes are expected to be enforced by server.
- Updated active navigation and sign-out; original dashboard and admin pages remain.
- Ticket detail display checks ownership; UI checks are not security boundaries. Backend must enforce ownership and admin role on every request. Existing Part 1 documentation suggests the list endpoint may return all tickets to any signed-in user: fix this on the backend, not merely with React filtering. Check registration cannot assign admin roles. Confirm GET /api/users/:id and PUT response contract against actual backend.

## Verification status
Eight Node helper tests passed in authoring environment. React dependencies were unavailable offline; browser/build/Cypress and live API integration were not verified. Original dependency versions/lockfile preserved. Component/page unit tests, actual AI Cypress recording, performance measurements, cloud deployment and CI/CD screenshots remain to be completed for final release. Production hosting must support SPA route fallback, configure VITE_API_URL to the deployed API including /api, and restrict backend CORS to the frontend origin. Never expose credentials or real tokens in screenshots.
