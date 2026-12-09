INTERVIEW HUB v1.3 - ADVANCED PREPARATION
Requires previously installed MVP, content v1.1 and coding v1.2 updates.
Copy src/ and scripts/ into your existing interview-hub project; overwrite matching files only. Do not delete src/data or other files. Commit or back up local customizations first.

New: random timed mock interviews, self-rating, spaced repetition, editable daily checklist, progress analytics, JSON backup/restore and settings. No new dependencies. The editor and mock answers are not AI-graded; no microphone or live code execution. Active mock sessions and scratch answers are temporary. Leaving one discards its summary but keeps recorded ratings. Daily task completion is manually marked. Review dates are scheduled by mock/review ratings; weak unscheduled practice ratings enter the due queue. Data is local to the browser. The backup contains private notes and code; restore replaces all whitelisted app storage keys after confirmation. No cross-device sync.

Local verification:
  npm run dev
  node scripts/test-advanced.mjs
  npm run build
Open Dashboard > Open Advanced Hub. Test a short mock session and wait for timeout; check reviews, daily plan, analytics, settings, export and restore on a test browser profile. Check mobile layout. Export a backup before testing restore with real data.
For existing GitHub Pages/PWA deployment the previous workflow builds with --base=./ and regenerates dist/sw.js. Push only after local verification.

Checks performed during preparation: 7 pure logic tests; strict TS service check; UI source type compatibility checked with a minimal React declaration shim and reconstructed previous types. Actual React/Vite production build and browser/iPhone tests not performed because the full local project and dependencies are unavailable.
