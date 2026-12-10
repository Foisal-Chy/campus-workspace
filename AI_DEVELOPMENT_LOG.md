# AI-Assisted Development Log: Campus Workspace (MP5–MP6)

**Student:** Md. Foisal Hossen Chowdhury · **ID:** C253077 · **Section:** 3AM · **Course:** Software Development I (CSE-2340)

---

## 1. Task Understanding

For this assignment, I needed to expand my earlier Secure Login Portal and Notes project into a full multi-page React single-page application (SPA) called **Campus Workspace**.

The core requirements were divided into two milestones:

- **MP5 (Frontend & Routing):** Build a Vite + React Router SPA featuring `/`, `/login`, `/register`, `/dashboard`, `/notes`, and a custom 404 page. It required a shared layout, reusable components driven by props and state, at least three ShadCN/ui components, active-page navigation highlights, full mobile responsiveness, and live deployment.
- **MP6 (Authentication & Database):** Restrict Firebase Authentication strictly to verified `.ac.bd` institutional emails, implement route guards, preserve auth state across refreshes, and set up a single `notes` collection in Firestore (`title`, `content`, `userId`, `createdAt`). I also needed to enforce owner-only CRUD operations via Firestore Security Rules, secure credentials using `.env` variables (with `.env.example`), and verify everything on a live deployment.

---

## 2. How I Used AI Assistance

During development, I used Claude (Anthropic) as a coding partner to speed up my workflow while keeping full control over the architecture:

- **Requirement Breakdown:** I fed the assignment PDF and my previous project's codebase to map out exactly what needed to be refactored or added.
- **Scaffolding & Drafting:** I used AI to help draft the boilerplate for the routing setup, `AuthContext`, the custom `useNotes` hook, `firestore.rules`, and initial documentation.
- **Testing & Debugging:** I ran local builds and automated browser flows to catch edge cases early.
- **Code Comprehension:** Whenever AI suggested a pattern, I reviewed it line-by-line to make sure I understood how `App.jsx` handles nested routes, how `ProtectedRoute` and `PublicOnlyRoute` manage access, how `AuthContext` tracks sessions, and how Firestore rules validate ownership.

---

## 3. Key Implementation Decisions

- **Carrying Over Core Logic:** I reused my working Firebase email/password and Google sign-in logic, the `.ac.bd` domain validation regex, email verification checks, and `serverTimestamp()` for note creation from the earlier project.
- **Routing & Guards:** I structured nested routes inside a shared `Layout` component. `ProtectedRoute` blocks unauthenticated users from `/dashboard` and `/notes`, while `PublicOnlyRoute` redirects already signed-in users away from `/login` and `/register`. Any unknown path (`*`) renders a dedicated 404 page.
- **Persistent Auth State:** Inside `AuthContext`, I used `onAuthStateChanged` alongside a `loading` state so that refreshing the browser waits for Firebase to resolve the session instead of prematurely kicking a logged-in user back to the login screen. Unverified or non-`.ac.bd` accounts are never granted active session status.
- **Component Architecture:** I kept state management centralized in the page components (`editingNote`, `deleteTarget`, `saving`) and passed data and callback functions down as props to reusable components like `NoteForm` and `NoteItem`.
- **ShadCN/ui Integration:** I integrated Button, Card, Input, Label, Textarea, Alert, and Dialog (using a proper confirmation modal for deleting notes rather than a basic `window.confirm`).
- **Firestore & Security Rules:** All database interactions are isolated inside a single `useNotes` hook. Instead of requiring a composite index in Firestore, I queried by `where("userId", "==", uid)` and handled sorting on the client side. In `firestore.rules`, every read/write checks for a verified `.ac.bd` email, document ownership, allowed fields, character limits, and immutability for `userId` and `createdAt`.
- **Custom Visual Theme:** Rather than sticking to the default ShadCN look, I designed a "paper notebook" aesthetic—featuring a subtle cream background, forest-green and coral accents, Fraunces serif headings, highlighter-style underlines, offset card shadows, and slightly tilted sticky-note cards. All colors rely on CSS variables for seamless light/dark mode support, and animations respect the user's reduced-motion preferences.
- **Error Handling & Deployment:** I mapped raw Firebase error codes to user-friendly messages and added loading, empty, and error states across every view. Finally, I deployed the app on Vercel with a `vercel.json` rewrite rule so direct URL visits and page refreshes work without 404 errors.

---

## 4. Testing Performed

### Local Automated Testing

Before going live, I ran an automated test suite (40 checks using an in-memory mock for Firebase) to verify public routes, 404 handling, route redirects, `.ac.bd` domain filtering (including look-alike domains), unverified login blocks, session persistence on refresh, active nav links, note CRUD with the confirmation dialog, cross-user data isolation, sign-out behavior, and layout stability on a 390px mobile viewport without horizontal overflow. All 40 checks passed.

### Live Deployment Verification

Because local mocks cannot test real email delivery or server-side Firestore Security Rules, I outlined the following checklist to verify directly on the live Vercel deployment:

| Check | Result |
| :--- | :--- |
| Registration with `.ac.bd` email and verification email received | [ ] |
| Registration with a non-`.ac.bd` email rejected | [ ] |
| Login before email verification refused | [ ] |
| Login after verification works, and page refresh keeps the session | [ ] |
| Note create / edit / delete updates properly in Firestore | [ ] |
| Second account cannot view or access the first account's notes | [ ] |
| Sign-out immediately blocks access to `/dashboard` and `/notes` | [ ] |
| All routes load cleanly on direct URL entry and browser refresh | [ ] |

---

## 5. Error Investigated and Fixed

- **The Bug:** After clicking **Sign out**, the login page occasionally failed to display the *"You have been signed out."* confirmation banner.
- **Root Cause:** My sign-out handler passed the message via router state (`navigate("/login", { state })`) at the exact same moment the user state cleared to `null`. Because the user became `null`, `ProtectedRoute` simultaneously triggered its own redirect to `/login` without any state. Depending on which navigation won the race, the state message got overwritten—or if `navigate` ran before `AuthContext` updated, `PublicOnlyRoute` briefly saw the old user and bounced back to the dashboard.
- **The Fix:** I moved the notification into `AuthContext` as a temporary `flash` message set inside `signOutUser()`. When `AuthForm` mounts, it reads and clears that flash message once. Decoupling the message from router navigation completely eliminated the race condition, and the test passed consistently afterward.

---

## 6. Personal Reflection

Building **Campus Workspace** helped me connect frontend architecture with real backend security in a way my earlier single-page prototype didn't. Working with **React Router's nested layouts** and **ShadCN/ui** taught me how to keep UI components clean and reusable while lifting state up to the pages that actually own the data.

The trickiest part of the project was handling authentication timing and security boundaries. Making sure a browser refresh didn't falsely redirect a valid user—and solving the navigation race condition on sign-out—gave me a much clearer understanding of asynchronous state in React. Writing the Firestore Security Rules also pushed me to think beyond the UI, ensuring that even if someone bypassed the frontend, the database itself would reject unverified accounts, non-`.ac.bd` domains, or unauthorized data edits.

If I were to improve this project further, I would add a **"Resend verification email"** button on the login screen for users who miss the initial link, switch from manual fetches to Firestore's `onSnapshot` for real-time note syncing across tabs, and expand my automated tests to run directly against the Firebase Emulator Suite.
