# Campus Workspace

**Student:** Md. Foisal Hossen Chowdhury · **ID:** C253077 · **Section:** 3AM, CSE, IIUC
**Course:** Software Development I (CSE-2340) · **Assessment:** Mini Project 5–6 (MP5 + MP6)
**Live site:** `[https://YOUR-APP.vercel.app](https://campus-workspace-two.vercel.app/)`

Campus Workspace is a small online workspace where students sign in with their institutional email (`.ac.bd`) and keep private notes. It extends the earlier **Secure Login Portal and Notes** project (Firebase Authentication, Google sign-in, protected dashboard, Firestore notes) with a landing page, multi-page routing, reusable components, ShadCN/ui and a responsive layout.

## Features

**MP5 – React SPA**
- Vite + React, with React Router: `/`, `/login`, `/register`, `/dashboard`, `/notes` and a `*` not-found page
- Shared layout (`Layout`, `Navbar`) with an active-page indicator and a mobile menu
- Reusable components: `PageHeading`, `SummaryCard`, `NoteForm`, `NoteItem`, `AuthForm`, `PageLoader`
- Props pass data and handlers between components; React state drives the interactive behaviour
- ShadCN/ui components: `Button`, `Card`, `Input`, `Label`, `Textarea`, `Alert`, `Dialog`, `Skeleton`
- Responsive on mobile and desktop (Tailwind CSS v4)
- Original "paper notebook" design: cream paper background, forest-green and coral palette, serif headings, a yellow highlighter underline, printed offset shadows, tilted sticky-note cards, a scrolling ticker, slide/pop/rise animations and hover transitions, light/dark theme toggle (remembered in `localStorage`), loading skeletons and friendly empty states. All animations are switched off for `prefers-reduced-motion`

**MP6 – Firebase**
- Email/password registration and login (Firebase Web SDK), optional Google sign-in
- Only email addresses ending in `.ac.bd` (including subdomains such as `student@iiuc.ac.bd`) are accepted
- Verification email is sent on registration; only verified users enter the workspace
- Auth state is tracked with `onAuthStateChanged`, so refreshing the page keeps a valid user signed in
- `/dashboard` and `/notes` are protected; signed-out users are redirected to `/login`
- Sign-out works and private pages are blocked afterwards
- One Firestore collection, `notes`, with `title`, `content`, `userId`, `createdAt`
- Create, list, edit and delete notes; a user only reads and changes their own notes
- Firestore Security Rules check sign-in, verified email, the `.ac.bd` domain and ownership
- Firebase settings come from environment variables; the real `.env` is never committed

## Tech stack
React 19 · Vite · React Router 7 · Tailwind CSS 4 · ShadCN/ui (Radix UI) · Lucide icons · Plus Jakarta Sans and Fraunces fonts (self-hosted via Fontsource) · Firebase Authentication · Cloud Firestore · Vercel

## Project structure
```
src/
├── components/        Navbar, Layout, AuthForm, NoteForm, NoteItem, PageHeading, SummaryCard,
│   │                  ProtectedRoute, PublicOnlyRoute, PageLoader, ConfigError, EmptyState, ListSkeleton, ThemeToggle
│   └── ui/            ShadCN components (button, card, input, label, textarea, alert, dialog, skeleton)
├── context/           AuthContext.jsx   (current user + loading state)
├── hooks/             useNotes.js       (all Firestore CRUD for "notes")
├── lib/               auth-utils.js     (.ac.bd check, friendly error messages), utils.js
├── pages/             Home, Login, Register, Dashboard, Notes, NotFound
├── firebase.js        Firebase setup from environment variables
├── App.jsx            Route table
└── main.jsx           Entry point
firestore.rules        Security rules to publish in Firebase Console
vercel.json            Makes direct links and refresh work on Vercel (SPA rewrite)
.env.example           Placeholder environment variables
```

## Installation (run locally)
1. Install Node.js 20 or newer.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create your environment file (see below) and start the dev server:
   ```bash
   npm run dev
   ```
4. Open the URL shown in the terminal (usually `http://localhost:5173`).

Production build: `npm run build` (output in `dist/`), preview it with `npm run preview`.

## Environment variables
1. Copy `.env.example` to `.env`.
2. Replace the placeholders with the values from Firebase Console → Project settings → General → Your apps → SDK setup and configuration:

| Variable | Firebase value |
|---|---|
| `VITE_FIREBASE_API_KEY` | `apiKey` |
| `VITE_FIREBASE_AUTH_DOMAIN` | `authDomain` |
| `VITE_FIREBASE_PROJECT_ID` | `projectId` |
| `VITE_FIREBASE_STORAGE_BUCKET` | `storageBucket` |
| `VITE_FIREBASE_MESSAGING_SENDER_ID` | `messagingSenderId` |
| `VITE_FIREBASE_APP_ID` | `appId` |

`.env` is listed in `.gitignore` and must not be committed or included in the submitted ZIP. If a variable is missing, the app shows a setup message instead of a blank page. Vite bundles `VITE_` variables into browser code; Firebase web configuration is not a server secret, so access control is enforced by the Security Rules below.

## Firebase configuration
1. Firebase Console → **Add project**.
2. **Project settings → Your apps → Web (`</>`)** → register an app and copy the configuration into `.env`.
3. **Authentication → Sign-in method** → enable **Email/Password** (and **Google** if you want Google sign-in).
4. **Authentication → Templates** → check the *Email address verification* template.
5. **Firestore Database → Create database** (production mode). The collection `notes` is created automatically when the first note is saved. Do not create any other collection.
6. **Firestore Database → Rules** → paste the rules below (also in `firestore.rules`) → **Publish**.
7. After deployment: **Authentication → Settings → Authorized domains** → add your Vercel domain (for example `your-app.vercel.app`). Without this, Google sign-in and some auth requests fail on the live site.

### Firestore data model
Collection `notes`

| Field | Type |
|---|---|
| `title` | string |
| `content` | string |
| `userId` | string (Firebase Auth UID) |
| `createdAt` | Firestore timestamp |

### Firestore Security Rules
```
rules_version = '2';

service cloud.firestore {
  match /databases/{database}/documents {

    match /notes/{noteId} {

      function isInstitutionalUser() {
        return request.auth != null
          && request.auth.token.email_verified == true
          && request.auth.token.email.matches('.*@([A-Za-z0-9-]+\\.)*ac\\.bd$');
      }

      function hasValidFields() {
        return request.resource.data.keys().hasOnly(['title', 'content', 'userId', 'createdAt'])
          && request.resource.data.title is string
          && request.resource.data.title.size() > 0
          && request.resource.data.title.size() <= 100
          && request.resource.data.content is string
          && request.resource.data.content.size() > 0
          && request.resource.data.content.size() <= 5000;
      }

      allow read, delete: if isInstitutionalUser()
                          && resource.data.userId == request.auth.uid;

      allow create: if isInstitutionalUser()
                    && hasValidFields()
                    && request.resource.data.userId == request.auth.uid
                    && request.resource.data.createdAt is timestamp;

      allow update: if isInstitutionalUser()
                    && hasValidFields()
                    && resource.data.userId == request.auth.uid
                    && request.resource.data.userId == request.auth.uid
                    && request.resource.data.createdAt == resource.data.createdAt;
    }
  }
}
```
Everything not matched above is denied by default, so there is no public read or write access.

## Deployment (Vercel)
1. Push this project to a public GitHub repository (the real `.env` is ignored by `.gitignore`).
2. On [vercel.com](https://vercel.com) → **Add New → Project** → import the repository. Vercel detects Vite automatically (build command `npm run build`, output directory `dist`).
3. Open **Environment Variables** and add all six `VITE_FIREBASE_*` variables with your real values.
4. Click **Deploy**.
5. Add the Vercel domain to Firebase **Authorized domains** (Firebase configuration, step 7).
6. `vercel.json` rewrites every path to `index.html`, so opening `/notes` directly or refreshing a page does not return a 404.
7. If you change an environment variable later, redeploy the project so the new value is included.

## Testing checklist (run on the deployed site)
- [ ] `/`, `/login`, `/register` open without signing in; an unknown path shows the 404 page
- [ ] Registering with a non-`.ac.bd` address (for example Gmail) is rejected
- [ ] Registering with an `.ac.bd` address sends a verification email
- [ ] Logging in before verifying is refused with a clear message
- [ ] After verifying, login opens `/dashboard`
- [ ] Refreshing `/dashboard` and `/notes` keeps the user signed in
- [ ] Opening `/dashboard` or `/notes` while signed out redirects to `/login`
- [ ] Add, edit and delete a note; check the document in Firestore → Data → `notes`
- [ ] A second account cannot see the first account's notes
- [ ] Sign out works and `/notes` is blocked afterwards
- [ ] The layout works on a phone-sized screen (browser DevTools device mode)

## Notes
- No passwords or authentication tokens are stored in Firestore or `localStorage`.
- Notes are sorted in the browser (newest first), so no composite Firestore index is needed.
- The AI-assisted development log is in `AI_DEVELOPMENT_LOG.md`.
