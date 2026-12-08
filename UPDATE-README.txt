INTERVIEW HUB — MVP UPDATE (US-007 through US-010)

1. Commit or back up your current project first.
2. Extract this ZIP into your existing interview-hub project root. Replace matching files. Copy hidden .github as well.
3. Preserve src/data/modules.ts, src/data/lessons.ts, src/data/questions.ts, src/types/index.ts, package.json, package-lock.json, tsconfig files and vite.config.ts. These are not replaced by this update.
4. Run npm run dev for normal development. Notes and resume work in dev. The service worker runs only in production.
5. Production test: npm run build -- --base=./
   Then: node scripts/prepare-pwa.mjs
   Then: npm run preview
   Visit the preview URL (typically http://localhost:4173), wait for service worker installation, reload once, then test offline using browser devtools.
6. To deploy to GitHub Pages: repository Settings > Pages > Build and deployment > Source > GitHub Actions. If a different deployment workflow already exists, keep only one workflow for Pages. Commit and push, then inspect Actions. Open the published HTTPS URL in Safari on iPhone > Share > Add to Home Screen.

Acceptance checks: create/edit/delete a note; reopen same lesson; notes isolated by topic; resume last lesson after refresh; master a topic then refresh; check old ratings and bookmarks; mobile layout; production offline cache. Browser storage is origin-specific and not synchronized. Data on localhost:5173 is not automatically copied to preview or GitHub Pages. Clearing browser data removes saved progress, ratings, bookmarks and notes. Existing lesson and question content is not expanded by this package.

Verification performed: TS/TSX syntax transpilation; generated service worker syntax and asset list checked with a mock dist. Full React/Vite build and browser/iPhone testing require the existing project and have not been performed here.
