# XD_PROJECT_STATE.md

## 1. Project
XD — Your Next Obsession. Messaging + groups + status + profiles web app (Android, tablet, desktop). Admin dashboard "XD Admin Dashboard — Powered by Jadix" planned.

## 2. Current stage
Stage 1 — Architecture and foundation: files delivered, NOT yet built or deployed by the owner. Awaiting review and approval.

## 3. Stack and architecture
React 18 + Vite 6 + TypeScript, Tailwind CSS v4 (Vite plugin), React Router 6, lucide-react icons, Firebase JS SDK (v11 range). Hosting: Firebase Hosting, deployed by GitHub Actions on push to main. Backend (later): Auth, Firestore, Storage, FCM, Cloud Functions (needs Blaze plan). Firebase project id: xxxd-c4d71.

## 4. Folder and file structure
```
.firebaserc
.github/workflows/deploy.yml
.gitignore
apps/web/index.html
apps/web/package.json
apps/web/public/favicon.svg
apps/web/public/manifest.webmanifest
apps/web/src/App.tsx
apps/web/src/components/AppShell.tsx
apps/web/src/components/ui.tsx
apps/web/src/firebase/config.ts
apps/web/src/main.tsx
apps/web/src/pages/ChatsPage.tsx
apps/web/src/pages/ExplorePage.tsx
apps/web/src/pages/SettingsPage.tsx
apps/web/src/pages/StatusPage.tsx
apps/web/src/styles/index.css
apps/web/src/vite-env.d.ts
apps/web/tsconfig.json
apps/web/vite.config.ts
firebase.json
```
Planned later: apps/admin/, functions/, firestore.rules, firestore.indexes.json, storage.rules.

## 5. Features implemented
- App shell with responsive navigation (bottom bar on phones, side rail on desktop).
- Four routed pages: Chats, Explore, Status, Settings.
- Dark/purple glass visual identity, safe-area spacing, 16px inputs rule, reduced-motion support.
- Firebase app initialisation (config only).

## 6. Partially implemented
- Chats page shows a default purple banner as a visual placeholder only.
- All four pages are layout previews, not working features.

## 7. Not yet implemented
Authentication, profiles, banners upload, messaging, media, groups, status, settings, premium theming, admin dashboard, rules, Functions, FCM, payments.

## 8. Firebase services configured
Web app registered (config in apps/web/src/firebase/config.ts). Hosting via GitHub Actions requires secret FIREBASE_SERVICE_ACCOUNT (set by owner). No other service is enabled or used yet.

## 9. Collections and database structure
None created yet. Planned: users, users/{uid}/private, usernames, friends, blocks, conversations/messages, groups/members/messages, statuses/viewers, reports, announcements, adminLogs, subscriptions.

## 10. Rules and backend
None written yet.

## 11. Files created this stage
All files listed in section 4.

## 12. Files modified this stage
None.

## 13. Technical decisions
- Vite build + GitHub Actions because the owner has no computer.
- Firebase Hosting over GitHub Pages: same project as backend, simple SPA rewrites.
- Tailwind v4 Vite plugin: no tailwind.config or postcss files needed.
- CSS variables (--xd-accent) so premium banner theming can change the whole app later.
- No root package.json: single web app installs from apps/web.
- Firebase web config is public by design; protection comes from rules.
- Blaze plan required later for Cloud Functions and Cloud Storage.

## 14. Known bugs / problems
None known. Build not yet run (see tests).

## 15. Tests performed
None executed. The code was written without running npm install, tsc or a browser. First real test is the GitHub Actions build.

## 16. Next steps
Owner uploads files, adds FIREBASE_SERVICE_ACCOUNT secret, confirms build and site load on phone. After approval, Stage 2 (auth, profiles, banners, admin claims function).

## 17. Continuing without rebuilding
Start new chats by pasting this file and NEXT_STAGE_HANDOFF.md. Do not recreate Stage 1 files; only add or modify what the stage needs and list them.
