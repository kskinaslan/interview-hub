INTERVIEW HUB v1.2 — Coding Practice

Prerequisite: apply MVP v1.0 and content v1.1 first. Merge this ZIP into the project root (replace matching files). Do not delete other files. If you customized App.tsx, Dashboard.tsx or index.css, compare and back up your changes before replacing them.

No new npm dependencies. Existing lessons, question data, localStorage keys, PWA scripts and deployment workflow are unchanged. A new codingPractice.v1 key stores drafts and self-assessed progress on this device.

Run: npm run dev
Open Dashboard > Start Coding.
Build: npm run build -- --base=./
PWA smoke test: node scripts/prepare-pwa.mjs && npm run preview (run as separate commands in Windows PowerShell 5.1).

100 original exercises: 30 TypeScript, 20 Java, 20 PostgreSQL, 20 Playwright, 10 API Testing. Filter, select, edit, copy, reveal hints and solutions, and record progress. The editor does not compile, run or automatically grade code. Java methods assume a class with java.util.*; SQL has a disposable practice fixture; Playwright/API snippets assume local practice application routes/fixtures, not provided in this update. Run in your own local development environment.

Manual acceptance tests:
1. Dashboard shows Start Coding; Back to Dashboard works.
2. Default count is 100; language counts are 30/20/20/20/10.
3. Search, difficulty and progress filters combine; reset restores all.
4. Type code, navigate away and back, reload: draft stays saved.
5. Hint and solution start hidden, toggle, and hide when changing challenge.
6. Set Solved; totals and language counters update; reload restores progress.
7. Reset Code confirms before discarding a changed draft.
8. Empty results show an appropriate message; boundary navigation is disabled.
9. Existing notes, lesson progress, question ratings and bookmarks are unchanged.
10. Verify mobile viewport, production build, and published PWA update.
