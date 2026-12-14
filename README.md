# Campus Workspace

### A Private, Secure & Organized Workspace for University Students

**Software Development I (CSE-2340)**  
**Mini Project 5 & 6 (MP5 + MP6)**

[Live Demo](https://campus-workspace-two.vercel.app/) · [Features](#features) · [Installation](#installation-and-local-setup) · [Firebase Setup](#firebase-configuration)

---

## Project Overview

**Campus Workspace** is a web-based personal workspace built to help university students keep their study notes organized, accessible, and secure.

The idea behind this project was to create a dedicated online space where students can manage their personal notes without worrying about unauthorized access. By combining React with Firebase Authentication and Cloud Firestore, the application provides a straightforward way to register, sign in, and manage notes through a private dashboard.

Students can create an account using their institutional email address, verify their email, and access their personal workspace. Once signed in, they can create, view, edit, and delete their notes. Each user's data is protected through Firebase authentication and database-level security rules.

Campus Workspace extends the earlier **Secure Login Portal and Notes** project into a more complete React application. It introduces structured page navigation, reusable components, a responsive interface, improved user experience, and stronger data protection.

### Project Information

| Information | Details |
|---|---|
| Project Name | Campus Workspace |
| Student Name | Md. Foisal Hossen Chowdhury |
| Student ID | C253077 |
| Section | 3AM |
| Department | Computer Science and Engineering |
| Institution | International Islamic University Chittagong (IIUC) |
| Course | Software Development I |
| Course Code | CSE-2340 |
| Assessment | Mini Project 5–6 (MP5 + MP6) |
| Project Type | React Single Page Application |
| Backend Services | Firebase Authentication & Cloud Firestore |
| Deployment Platform | Vercel |

**Live Application:** [https://campus-workspace-two.vercel.app/](https://campus-workspace-two.vercel.app/)

---

## Features

The project covers two major areas of development: React-based frontend development (MP5) and Firebase integration (MP6).

### MP5 — React Single Page Application

The frontend is developed using React and follows a component-based architecture. The main focus is on reusable components, smooth navigation, responsive layouts, and interactive user experiences.

#### 1. Multi-Page Navigation

- React Router 7 handles client-side navigation.
- Separate routes are available for Home, Login, Register, Dashboard, and Notes.
- A custom Not Found page handles unknown routes.
- Shared `Layout` and `Navbar` components maintain a consistent page structure.
- The active navigation item is highlighted.
- A responsive mobile navigation menu makes the application easier to use on smaller screens.

#### 2. Reusable React Components

The application uses reusable components to keep the code organized and reduce unnecessary duplication.

The main components include:

- `Navbar` — Application navigation.
- `Layout` — Shared page layout.
- `PageHeading` — Consistent page headings.
- `SummaryCard` — Displays summary information.
- `AuthForm` — Reusable authentication form.
- `NoteForm` — Handles note creation and editing.
- `NoteItem` — Displays individual notes.
- `PageLoader` — Handles loading states.
- `ProtectedRoute` — Restricts access to private pages.
- `PublicOnlyRoute` — Controls access to public authentication pages.
- `EmptyState` — Displays helpful messages when content is unavailable.
- `ListSkeleton` — Displays loading placeholders.
- `ThemeToggle` — Switches between light and dark themes.

Props are used to pass data and event handlers between components, while React state manages interactive behavior and updates the interface when data changes.

#### 3. ShadCN/UI Integration

ShadCN/UI is used to create consistent and reusable interface elements.

The implemented components include:

- Button
- Card
- Input
- Label
- Textarea
- Alert
- Dialog
- Skeleton

These components are built on accessible UI primitives provided by Radix UI.

#### 4. Responsive Design

The application is designed to work across different screen sizes.

- Mobile-friendly layouts.
- Responsive navigation.
- Flexible content sections.
- Consistent spacing and typography.
- Tailwind CSS 4 for styling and responsive utilities.

#### 5. Custom Visual Design

Instead of following a generic dashboard template, Campus Workspace uses a distinctive paper-notebook-inspired design.

The visual style includes:

- Warm cream-colored paper backgrounds.
- Forest-green and coral color palette.
- Serif headings using Fraunces.
- Plus Jakarta Sans for general interface typography.
- Yellow highlighter-style heading decorations.
- Printed offset shadows.
- Slightly tilted sticky-note cards.
- A continuously scrolling ticker.
- Subtle slide, pop, and rise animations.
- Smooth hover transitions.
- Light and dark theme support.

The selected theme is saved in `localStorage`, so the preference remains consistent when the user revisits the application.

Loading skeletons and friendly empty states make the interface more informative while data is loading or when no notes are available.

Animations are disabled when the user's device has `prefers-reduced-motion` enabled, providing a more comfortable experience for users who prefer reduced motion.

### MP6 — Firebase Authentication & Database

Firebase provides the authentication and cloud database functionality of Campus Workspace.

#### 1. User Registration and Login

- Email and password authentication using Firebase Authentication.
- Optional Google sign-in.
- Registration restricted to institutional email addresses ending in `.ac.bd`.
- Supports institutional subdomains, such as `student@iiuc.ac.bd`.
- Verification email sent after registration.
- Email verification required before entering the workspace.

#### 2. Authentication State Management

- `onAuthStateChanged` tracks the current authentication state.
- `AuthContext` manages the authenticated user's information and loading state.
- Existing authentication sessions are maintained after refreshing the page.
- Users can securely sign out of their accounts.

#### 3. Protected Routes

The Dashboard and Notes pages are protected from unauthorized access.

- Signed-out users are redirected to the Login page.
- Unverified users cannot access the workspace.
- Authenticated users are prevented from unnecessarily accessing Login and Register pages through `PublicOnlyRoute`.
- Private pages remain inaccessible after signing out.

#### 4. Personal Notes Management

Users can manage their own notes through complete CRUD functionality.

| Operation | Functionality |
|---|---|
| Create | Add a new note with a title and content. |
| Read | View previously saved notes. |
| Update | Edit an existing note. |
| Delete | Remove a note that is no longer needed. |

Each note contains four fields:

- `title`
- `content`
- `userId`
- `createdAt`

All notes are stored in Cloud Firestore and displayed with the newest entries first.

#### 5. Firestore Security

Firestore Security Rules provide database-level access control.

The rules ensure that:

- Only authenticated users can access notes.
- Users must have a verified email address.
- Only valid `.ac.bd` institutional email addresses are accepted.
- Users can read and delete only their own notes.
- Users can create notes using their own Firebase UID.
- Existing note ownership cannot be changed.
- Note titles and content must follow the defined validation limits.
- Public database access is denied by default.

---

## Technology Stack

The project uses modern frontend technologies and Firebase services.

| Technology | Purpose |
|---|---|
| React 19 | Building the user interface |
| Vite | Development server and build tool |
| React Router 7 | Client-side routing |
| Tailwind CSS 4 | Styling and responsive layouts |
| ShadCN/UI | Reusable UI components |
| Radix UI | Accessible UI primitives |
| Lucide React | Icons |
| Fontsource | Self-hosted fonts |
| Plus Jakarta Sans | General interface typography |
| Fraunces | Serif headings |
| Firebase Authentication | User authentication |
| Cloud Firestore | Cloud database and note storage |
| Vercel | Application hosting and deployment |

---

## Application Pages & Routes

React Router manages navigation between the application's pages without requiring full-page reloads.

| Route | Page | Access |
|---|---|---|
| `/` | Home | Public |
| `/login` | Login | Public only |
| `/register` | Register | Public only |
| `/dashboard` | Dashboard | Protected |
| `/notes` | Notes | Protected |
| `*` | Not Found | Public |

### Navigation Structure

The application uses a shared `Layout` component to maintain a consistent structure across pages.

The `Navbar` component provides:

- Navigation links.
- Active-page indicators.
- Responsive mobile navigation.
- Access to the application's main sections.

Authentication-based route handling ensures that users can access only the pages permitted by their current authentication state.

---

## Project Structure

The source code is organized into separate directories according to functionality. This structure keeps components, pages, authentication logic, and database operations independent and manageable.

```text
campus-workspace/
│
├── public/
│
├── src/
│   │
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Layout.jsx
│   │   ├── AuthForm.jsx
│   │   ├── NoteForm.jsx
│   │   ├── NoteItem.jsx
│   │   ├── PageHeading.jsx
│   │   ├── SummaryCard.jsx
│   │   ├── ProtectedRoute.jsx
│   │   ├── PublicOnlyRoute.jsx
│   │   ├── PageLoader.jsx
│   │   ├── ConfigError.jsx
│   │   ├── EmptyState.jsx
│   │   ├── ListSkeleton.jsx
│   │   ├── ThemeToggle.jsx
│   │   │
│   │   └── ui/
│   │       ├── button.jsx
│   │       ├── card.jsx
│   │       ├── input.jsx
│   │       ├── label.jsx
│   │       ├── textarea.jsx
│   │       ├── alert.jsx
│   │       ├── dialog.jsx
│   │       └── skeleton.jsx
│   │
│   ├── context/
│   │   └── AuthContext.jsx
│   │
│   ├── hooks/
│   │   └── useNotes.js
│   │
│   ├── lib/
│   │   ├── auth-utils.js
│   │   └── utils.js
│   │
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── Dashboard.jsx
│   │   ├── Notes.jsx
│   │   └── NotFound.jsx
│   │
│   ├── firebase.js
│   ├── App.jsx
│   └── main.jsx
│
├── firestore.rules
├── vercel.json
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

### Important Files

| File | Responsibility |
|---|---|
| `App.jsx` | Defines application routes and page structure. |
| `main.jsx` | Application entry point. |
| `firebase.js` | Initializes Firebase using environment variables. |
| `AuthContext.jsx` | Manages authentication state and current user information. |
| `useNotes.js` | Handles Firestore CRUD operations for notes. |
| `auth-utils.js` | Contains institutional email validation and friendly authentication error messages. |
| `utils.js` | Contains shared utility functions. |
| `firestore.rules` | Defines Firestore database access permissions. |
| `vercel.json` | Configures SPA routing on Vercel. |
| `.env.example` | Documents the required Firebase environment variables. |

---

## Installation and Local Setup

Follow these steps to run Campus Workspace on your local machine.

### Prerequisites

Make sure the following are installed:

- Node.js 20 or newer.
- npm.
- Git.
- A Firebase account.

### 1. Clone the Repository

```bash
git clone <your-repository-url>
```

Navigate to the project directory:

```bash
cd campus-workspace
```

### 2. Install Dependencies

Run the following command to install the required packages:

```bash
npm install
```

### 3. Configure Environment Variables

Copy `.env.example` to a new file named `.env` in the project root.

Add your Firebase project configuration values to the new file.

The required variables are listed in the Environment Variables section.

### 4. Start the Development Server

Run:

```bash
npm run dev
```

Vite starts the development server. Open the local URL displayed in the terminal.

The default address is usually:

```text
http://localhost:5173
```

### 5. Create a Production Build

To generate an optimized production build:

```bash
npm run build
```

The generated files will be available inside the `dist/` directory.

To preview the production build locally:

```bash
npm run preview
```

---

## Environment Variables

Firebase configuration is managed through environment variables rather than hardcoding the configuration values into application files.

Create a `.env` file in the project root and add the following variables:

| Environment Variable | Firebase Configuration Property |
|---|---|
| `VITE_FIREBASE_API_KEY` | `apiKey` |
| `VITE_FIREBASE_AUTH_DOMAIN` | `authDomain` |
| `VITE_FIREBASE_PROJECT_ID` | `projectId` |
| `VITE_FIREBASE_STORAGE_BUCKET` | `storageBucket` |
| `VITE_FIREBASE_MESSAGING_SENDER_ID` | `messagingSenderId` |
| `VITE_FIREBASE_APP_ID` | `appId` |

These values are available in:

**Firebase Console → Project Settings → General → Your Apps → SDK Setup and Configuration**

### Example Environment File

```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

### Environment Variable Security

- The actual `.env` file is included in `.gitignore`.
- Never commit the real `.env` file to GitHub.
- Do not include real environment values in the submitted project ZIP.
- Variables prefixed with `VITE_` are included in the browser bundle by Vite.
- Firebase web configuration is not a server-side secret. Database access is protected through Firebase Authentication and Firestore Security Rules.
- If a required configuration value is missing, the application displays a setup message instead of a blank page.

---

## Firebase Configuration

Complete the following steps to configure Firebase for Campus Workspace.

### 1. Create a Firebase Project

1. Open the [Firebase Console](https://console.firebase.google.com/).
2. Select **Add Project**.
3. Enter a project name.
4. Complete the project creation process.

### 2. Register a Web Application

1. Open Firebase Project Settings.
2. Navigate to the **General** tab.
3. Select the Web icon (`</>`).
4. Register your application.
5. Copy the Firebase SDK configuration.
6. Add the configuration values to your local `.env` file.

### 3. Enable Authentication Providers

Navigate to:

**Authentication → Sign-in Method**

Enable the following providers:

- Email/Password
- Google (optional)

### 4. Configure Email Verification

Navigate to:

**Authentication → Templates**

Check the Email Address Verification template to ensure that users receive verification emails after registration.

### 5. Create Cloud Firestore Database

1. Open **Firestore Database**.
2. Select **Create Database**.
3. Choose **Production Mode**.
4. Complete the database setup.

The `notes` collection is created automatically when the first note is saved. No additional collection needs to be created.

### 6. Publish Firestore Security Rules

Navigate to:

**Firestore Database → Rules**

Copy the rules from the project's `firestore.rules` file and publish them.

The complete rules are included in the Firestore Security Rules section below.

### 7. Configure Authorized Domains

After deploying the application, navigate to:

**Authentication → Settings → Authorized Domains**

Add the deployed Vercel domain:

```text
campus-workspace-two.vercel.app
```

This allows Firebase Authentication to work with the deployed application, including Google sign-in when enabled.

---

## Firestore Database Design

Campus Workspace uses one Firestore collection named `notes` to store users' personal notes.

### Collection: `notes`

Each document represents a note created by an individual user.

| Field | Data Type | Description |
|---|---|---|
| `title` | String | Title of the note |
| `content` | String | Main note content |
| `userId` | String | Firebase Authentication UID of the note owner |
| `createdAt` | Timestamp | Note creation timestamp |

### Example Document

```javascript
{
  title: "Data Structures - Binary Search Tree",
  content: "A Binary Search Tree is a binary tree...",
  userId: "firebase-auth-user-uid",
  createdAt: Timestamp
}
```

The `userId` field associates each note with its owner. Firestore Security Rules use this field to ensure that users can access only their own notes.

---

## Firestore Security Rules

The following Firestore Security Rules protect the `notes` collection by checking authentication, email verification, institutional email domains, document ownership, and data validation.

Copy the following rules into:

**Firebase Console → Firestore Database → Rules**

```javascript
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

### Security Rule Explanation

| Security Check | Purpose |
|---|---|
| Authentication required | Prevents unauthenticated database access. |
| Email verification | Requires users to verify their email address. |
| Institutional email validation | Restricts access to `.ac.bd` email addresses. |
| Ownership verification | Ensures users access only their own notes. |
| Field validation | Rejects unexpected document fields. |
| Title validation | Requires a non-empty title with a maximum length of 100 characters. |
| Content validation | Requires non-empty content with a maximum length of 5,000 characters. |
| UID protection | Prevents users from changing note ownership. |
| Timestamp protection | Prevents modification of the original creation timestamp during updates. |
| Default deny | Denies database access unless explicitly permitted by a rule. |

These rules ensure that access restrictions are enforced by Firestore itself, not just by the application's frontend.

---

## Deployment on Vercel

Campus Workspace is deployed on Vercel. The following steps describe how to deploy the application again.

### 1. Push the Project to GitHub

Create a GitHub repository and push the project source code.

Before pushing, make sure the actual `.env` file is excluded through `.gitignore`.

### 2. Import the Repository into Vercel

1. Visit [Vercel](https://vercel.com/).
2. Select **Add New → Project**.
3. Import the GitHub repository.
4. Allow Vercel to detect the Vite configuration.

### 3. Configure Build Settings

Use the following settings if they are not detected automatically:

| Setting | Value |
|---|---|
| Framework Preset | Vite |
| Build Command | `npm run build` |
| Output Directory | `dist` |
| Install Command | `npm install` |

### 4. Add Environment Variables

Open the project's Environment Variables settings and add all six Firebase variables:

- `VITE_FIREBASE_API_KEY`
- `VITE_FIREBASE_AUTH_DOMAIN`
- `VITE_FIREBASE_PROJECT_ID`
- `VITE_FIREBASE_STORAGE_BUCKET`
- `VITE_FIREBASE_MESSAGING_SENDER_ID`
- `VITE_FIREBASE_APP_ID`

Use the corresponding values from Firebase Console.

### 5. Deploy the Application

Click **Deploy** and wait for the production build to finish.

### 6. Configure Firebase Authorized Domains

Add the deployed Vercel domain to:

**Firebase Authentication → Settings → Authorized Domains**

### 7. Configure SPA Routing

The project includes a `vercel.json` configuration that rewrites application routes to `index.html`.

This allows users to open routes such as `/dashboard` and `/notes` directly or refresh those pages without receiving a Vercel 404 error.

### 8. Redeploy After Environment Changes

If an environment variable is changed, redeploy the project so the updated configuration is included in the production build.

**Live Application:** [Campus Workspace](https://campus-workspace-two.vercel.app/)

---

## Testing and Verification

The following checklist covers the application's navigation, authentication, note management, database security, and responsive design.

### Application Navigation

- [ ] Home page loads successfully.
- [ ] Login page opens without signing in.
- [ ] Register page opens without signing in.
- [ ] Dashboard is protected.
- [ ] Notes page is protected.
- [ ] Unknown routes display the custom 404 page.
- [ ] Active navigation indicators work correctly.
- [ ] Mobile navigation works correctly.
- [ ] Direct route access works on the deployed site.
- [ ] Refreshing a private route does not return a Vercel 404 error.

### Authentication

- [ ] Registration with a non-`.ac.bd` email address is rejected.
- [ ] Registration with a valid institutional email address succeeds.
- [ ] A verification email is sent after registration.
- [ ] Login before email verification is refused.
- [ ] Login after verification successfully opens the Dashboard.
- [ ] Authentication state persists after refreshing the page.
- [ ] Google sign-in works when enabled and configured.
- [ ] Sign-out successfully ends the authenticated session.
- [ ] Private pages are inaccessible after signing out.

### Notes Management

- [ ] A user can create a new note.
- [ ] Saved notes appear on the Notes page.
- [ ] Existing notes can be edited.
- [ ] Notes can be deleted.
- [ ] Notes are displayed with the newest entries first.
- [ ] Note documents appear in Firestore → Data → `notes`.

### Database Security

- [ ] Signed-out users cannot read or write notes.
- [ ] Unverified users cannot access the notes collection.
- [ ] Users cannot read another user's notes.
- [ ] Users cannot edit another user's notes.
- [ ] Users cannot delete another user's notes.
- [ ] Users cannot change the `userId` ownership field.
- [ ] Invalid or unexpected document fields are rejected.

### Responsive Design

- [ ] Layout works on desktop screens.
- [ ] Layout works on tablet screens.
- [ ] Layout works on mobile screens.
- [ ] Forms remain usable on smaller screens.
- [ ] Navigation works on smaller screens.
- [ ] Light and dark themes work correctly.
- [ ] Reduced-motion preferences are respected.

---

## Additional Implementation Notes

A few implementation decisions help keep the application organized and maintainable.

- Authentication state is managed through React Context instead of being duplicated across individual pages.
- Firestore CRUD operations are grouped inside the `useNotes.js` custom hook.
- Reusable components help reduce unnecessary code duplication.
- Notes are sorted on the client side, newest first, so no composite Firestore index is required for the current implementation.
- Passwords and authentication tokens are not manually stored in Firestore or `localStorage`.
- The selected visual theme is persisted using `localStorage`.
- Firebase configuration is supplied through environment variables.
- Missing Firebase configuration is handled through the dedicated `ConfigError` component.
- Firestore Security Rules provide an additional layer of protection beyond frontend route restrictions.
- The AI-assisted development process and relevant development notes are documented separately in `AI_DEVELOPMENT_LOG.md`.

---

## Learning Outcomes

Developing Campus Workspace provided practical experience with several important concepts in modern web development.

Through this project, the following concepts were implemented and explored:

1. Building a React application using a component-based architecture.
2. Managing application state and passing data through props.
3. Implementing client-side navigation with React Router.
4. Creating reusable components and custom React hooks.
5. Designing responsive interfaces using Tailwind CSS.
6. Integrating ShadCN/UI components into a React project.
7. Implementing email/password and Google authentication with Firebase.
8. Managing authentication state using React Context.
9. Performing Create, Read, Update, and Delete operations with Cloud Firestore.
10. Protecting private routes based on authentication status.
11. Writing Firestore Security Rules for user-specific data ownership.
12. Managing environment variables in a frontend application.
13. Building and deploying a production application using Vercel.

---

## Project Status

Campus Workspace brings together the React development requirements of MP5 and the Firebase integration requirements of MP6 in a single application.

It demonstrates how a component-based frontend, cloud authentication, and database security can work together to create a practical workspace for university students.

The application combines a custom notebook-inspired interface with institutional email verification, protected navigation, and personal note management.

**Developed as part of Software Development I (CSE-2340), Mini Project 5–6.**

---

### Campus Workspace

*A better-organized space for everyday learning.*

**[Visit Campus Workspace](https://campus-workspace-two.vercel.app/)**

