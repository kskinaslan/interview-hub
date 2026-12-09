INTERVIEW HUB v2.0 — PROFESSIONAL INTERVIEW STUDIO
Requires the earlier v1.0 MVP, v1.1 content, v1.2 coding and v1.3 advanced updates.
Copy src/ and scripts/ into your existing interview-hub project and replace matching files. Do not delete existing files. Back up custom edits and export a browser-data backup first.

Open Dashboard > Open Studio. New features: 330 flashcards derived from the existing questions (not 330 new questions), saved recall ratings, category/status filters, shuffled cards, original 56-question CTFL practice bank, randomized 40-question/60-minute full exam, short quizzes and chapter practice, countdown, flagged questions, automatic scoring, answer explanations, exam history, 15 STAR writing prompts, personal project portfolio, cross-library search, interview-day checklist, weighted self-reported readiness score, dark/light/system appearance, expanded backups. Exam questions are original practice material, not official exam questions; the full exam uses a chapter distribution approximation, not an official exam blueprint. No AI grading, microphone or cloud sync. In-progress exam and unsaved writing drafts are temporary. Save stories and projects explicitly. Flashcard ratings are independent of question-bank ratings. Data remains on-device. Older backups preserve Studio data when the new key is absent.

Run from the project root:
  npm run dev
  node scripts/test-advanced.mjs
  npm run build
For local production PWA preview:
  npm run build -- --base=./
  node scripts/prepare-pwa.mjs
  npm run preview

Check: flashcard rating survives refresh; exam question navigation and timeout; flag/unflag; score and history; save/edit/delete a STAR story and project; search; theme persists; old backup restores safely; mobile layout. Export real data before testing restore. Existing GitHub Actions workflow regenerates the PWA service worker.

Preparation checks: 15 pure logic tests passed (including the 7 previous tests). Strict TypeScript service check passed; app source compatibility checked using reconstructed previous project and a minimal React type declaration shim. Actual Vite production build and browser/iPhone test not performed. No new dependencies required.
Official exam format reference: https://istqb.org/certifications/certified-tester-foundation-level-ctfl-v4-0/
