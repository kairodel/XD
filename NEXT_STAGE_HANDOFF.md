# NEXT_STAGE_HANDOFF.md

Current: Stage 1 delivered, awaiting owner test results.

Before Stage 2:
1. Confirm the GitHub Actions run is green and the Hosting URL shows XD with 4 tabs.
2. Upgrade Firebase to Blaze and set a budget alert (needed from Stage 2 for Functions).
3. In Firebase Console enable Authentication > Email/Password, create Firestore (production mode), enable Storage.

Stage 2 scope: auth (register, login, logout, reset, email verification, persistence, account deletion), user profiles, username uniqueness, profile picture, banner upload with compression, first Firestore/Storage rules, Cloud Function that assigns the admin claim securely.
Rules: keep the existing architecture, list new/modified/removed files, update XD_PROJECT_STATE.md.
