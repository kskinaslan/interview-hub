# Interview Hub v3.0 — cumulative full-stack update

## Install over your existing Vite React/TypeScript project
1. Export a backup from Advanced Hub and commit your current source code. Keep the backup private.
2. Stop the development server. Copy all ZIP contents to your existing `interview-hub` project folder, replacing matching files. Keep the existing root `package.json`, `package-lock.json`, Vite configuration, tsconfig files and `.git` directory. The package contains cumulative source, content and assets from previous releases, so you do not need to install each earlier ZIP separately. It is not a standalone Vite scaffold. Custom source changes in replaced files need manual merging.
3. Run `npm install` if necessary, then `npm run dev`. Open the dashboard > Open Career & Full-stack Lab.
4. Verify `npm run build`, `node scripts/test-advanced.mjs`, and `node --test server/api.test.mjs`.

## Optional API and PostgreSQL (second PowerShell terminal)
The offline frontend is usable without the API or PostgreSQL. Do not put personal credentials in source code.

### Option A: existing PostgreSQL installation
Create a database named `interview_hub` and a dedicated database user with privileges to create tables in that database using your local PostgreSQL administration tool. Do not use a database administrator account for the app. Set its connection string in `server/.env`.

### Option B: Docker (if already installed)
From the project root:
```powershell
cd server
Copy-Item .env.example .env
notepad .env
```
Set a unique `POSTGRES_PASSWORD` and use the same password (URL-encoded if necessary) in `DATABASE_URL=postgresql://interview:YOUR_PASSWORD@127.0.0.1:55432/interview_hub`. `docker compose up -d` starts a PostgreSQL 16 container bound to localhost. The named Docker volume retains database data. Never commit `.env` or backup files. Do not delete the volume unless you intend to erase the database.

### Start the backend
From the `server` folder, create `.env` if you have not done so (`Copy-Item .env.example .env`), configure the database URL and allowed frontend origins, and then:
```powershell
npm install
npm start
```
The server initializes its tables automatically. Check `http://localhost:8787/api/health` in your browser. The API listens on localhost by default. To create your first account, temporarily set `ALLOW_REGISTRATION=true` in `.env` and restart the backend. In the frontend open Career & Full-stack Lab > Cloud Account > Check API > Create Account. Choose a unique password (12+ characters). Set registration back to false and restart the server after account creation. For another device, sign in to the same account, Check Cloud Data, and explicitly choose Upload Local Data or Restore Cloud Data. Uploads replace the entire remote snapshot and use revision checks to prevent silent concurrent overwrites. Restore replaces local data; export a local backup first. There is no automatic merge. Sign-in tokens expire after 7 days and are held only in memory on the frontend; refresh signs out. Local data remains on the browser after sign-out; use a private device/profile. No email recovery or account deletion UI yet.

### Optional AI coaching
Only an authorized server operator should configure `OPENAI_API_KEY` and `OPENAI_MODEL` in `server/.env` (never in frontend/Vite variables or Git). AI requires a separately configured API service and may incur charges. The endpoint limits requests and only sends the selected question, sample answer and typed answer after explicit confirmation. Do not enter personal or employer-confidential data. AI feedback is educational and not a hiring decision. With no key/model, all local learning, voice recording and reference answers still work. No audio or CV text is automatically sent to an AI provider.

## Career tools
Applications: create, edit, delete, filter and track stages, dates, follow-up and notes. CV Match: paste a redacted skills summary and job description; fixed skill dictionary, no external API, no ATS or hiring prediction. Role preparation suggests curriculum modules and existing questions. Notes and career data are included in backup and manual cloud sync. Voice rehearsal reads questions aloud if browser speech synthesis is available, records up to two minutes and plays back audio locally; no speech recognition, saved recording or voice grading.

## Live code lab
12 JavaScript function challenges with visible sample tests. Use only code you write yourself. An opaque-origin sandbox iframe runs a dedicated worker with CSP denying network connections, a 2-second worker timeout, and a 4.5-second UI timeout. Browser compatibility varies; if the sandbox cannot start, use existing Coding Practice and VS Code. This is not a hardened multi-tenant execution service or a server-side judge. It does not execute TypeScript, Java, SQL or Playwright. Existing 100 coding challenges remain unchanged. No automatic storage of live lab drafts; existing Coding Practice retains its draft storage.

## Playwright and CI
From root:
```powershell
npm install -D @playwright/test
npx playwright install chromium webkit
npx playwright test --config=playwright.v3.config.ts
```
The config starts the local Vite dev server, and covers the dashboard, application CRUD, CV match, sample code tests and offline coach. GitHub Actions CI also runs logic tests, mocked HTTP API tests, build, PWA preparation, and browser tests. The existing GitHub Pages workflow remains the frontend deployment path. The API is NOT hosted by GitHub Pages. For phone/computer sync outside the local machine, a separately hosted HTTPS backend and a PostgreSQL service are required; set a precise CORS origin, use a TLS reverse proxy, keep registration disabled, use a private deployment, and arrange database backups. The package is a development MVP, not an audited production service. Do not expose the local dev API or database directly to the internet. API tests use an in-memory repository, not a running PostgreSQL server.

## Verified / not verified
- Existing and new TypeScript data/service strict type checks; source TS/TSX syntax checks.
- 17 study/career logic tests and 4 HTTP/security test groups passed in the creation environment; HTTP integration uses a mock/in-memory repository and mock AI response.
- The creation environment could not download npm dependencies; real Vite build, PostgreSQL connection, paid AI endpoint, Playwright browser suite and iPhone tests must be performed locally. Chromium navigation was blocked by the environment, so live sandbox runtime compatibility is not verified here.
