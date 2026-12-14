# Campus Workspace

### A Private, Secure & Organized Workspace for University Students

\<p align="center">
&#x20; \<strong>Software Development I (CSE-2340)\</strong>\<br/>
&#x20; Mini Project 5 & 6 (MP5 + MP6)
\</p>

\<p align="center">
&#x20; \<a href="[https://campus-workspace-two.vercel.app/](https://campus-workspace-two.vercel.app/)">Live Demo\</a> ·
&#x20; \<a href="#features">Features\</a> ·
&#x20; \<a href="#installation-and-local-setup">Installation\</a> ·
&#x20; \<a href="#firebase-configuration">Firebase Setup\</a>
\</p>

---

## Project Overview

**Campus Workspace** is a web-based personal workspace designed to help university students keep their study notes organized in one secure and accessible place.

The project started with a simple idea: create a dedicated space where students can manage their personal notes without worrying about unauthorized access. To achieve this, the application combines a clean and responsive user interface with Firebase Authentication and Cloud Firestore.

Students can register using their institutional email address, verify their account, sign in securely, and manage their own notes through a protected dashboard. Each user's notes remain private and are accessible only to their respective owner.

Campus Workspace builds upon the earlier **Secure Login Portal and Notes** project by introducing a complete React single-page application, multiple routes, reusable UI components, improved navigation, a consistent visual design, and stronger database-level access control.

### Project Information

| Information  | Details                                            |
| ------------ | -------------------------------------------------- |
| Project Name | Campus Workspace                                   |
| Student Name | Md. Foisal Hossen Chowdhury                        |
| Student ID   | C253077                                            |
| Section      | 3AM                                                |
| Department   | Computer Science and Engineering                   |
| Institution  | International Islamic University Chittagong (IIUC) |
| Course       | Software Development I (CSE-2340)                  |
| Course Code  | CSE-2340                                           |
| Assessment   | Mini Project 5–6 (MP5 + MP6)                       |
| Project Type | React SPA with Firebase Integration                |
| Deployment   | Vercel                                             |

**Live Application:** [https://campus-workspace-two.vercel.app/](https://campus-workspace-two.vercel.app/)

---

## Features

The project is divided into two major development parts, following the requirements of MP5 and MP6.

### MP5 — React Single Page Application

The frontend focuses on building a structured, interactive, and responsive application using React.

**1. Multi-Page Navigation**

- Implemented client-side routing with React Router 7.
- Separate pages for Home, Login, Register, Dashboard, and Notes.
- A custom 404 page handles unknown routes.
- Shared navigation and layout components provide a consistent experience throughout the application.
- Active navigation indicators help users identify their current page.
- A responsive mobile navigation menu supports smaller screens.

**2. Reusable React Components**

The application follows a component-based structure to keep the code organized and maintainable.

Some of the reusable components include:

- `Navbar` and `Layout`
- `PageHeading`
- `SummaryCard`
- `AuthForm`
- `NoteForm`
- `NoteItem`
- `PageLoader`
- `ProtectedRoute` and `PublicOnlyRoute`
- `EmptyState` and `ListSkeleton`
- `ThemeToggle`

Props are used to pass data and event handlers between components, while React state manages interactive elements and application behavior.

**3. ShadCN/UI Integration**

ShadCN/UI components are used to create consistent and accessible interface elements.

Implemented components include:

- Button
- Card
- Input
- Label
- Textarea
- Alert
- Dialog
- Skeleton

**4. Responsive User Interface**

- Designed to work across mobile, tablet, and desktop screens.
- Built with Tailwind CSS 4.
- Includes responsive spacing, layouts, navigation, and content sections.

**5. Custom Visual Design**

Rather than using a generic dashboard template, Campus Workspace follows an original paper-notebook-inspired visual direction.

The interface includes:

- Warm cream-colored paper backgrounds.
- Forest-green and coral accent colors.
- Serif-style headings with a distinctive editorial feel.
- Yellow highlighter-style heading decorations.
- Printed offset shadows and tilted sticky-note cards.
- A continuously scrolling ticker.
- Subtle slide, pop, and rise animations.
- Smooth hover and interaction transitions.
- Light and dark theme support.

The selected theme is saved in `localStorage`, allowing it to remain consistent when the user revisits the application.

Loading skeletons and friendly empty states provide a better experience while data is being loaded or when no notes are available.

All non-essential animations are disabled when the user's device has `prefers-reduced-motion` enabled.

### MP6 — Firebase Authentication & Database

The backend functionality is powered by Firebase, providing authentication and secure cloud-based note storage.

**1. User Registration and Login**

- Email and password authentication using Firebase Authentication.
- Optional Google sign-in.
- Registration is restricted to institutional email addresses ending in `.ac.bd`.
- Subdomains are supported, including addresses such as `student@iiuc.ac.bd`.
- A verification email is sent after registration.
- Users must verify their email address before accessing the workspace.

**2. Authentication State Management**

- `onAuthStateChanged` tracks the current authentication state.
- The authenticated user's information and loading state are maintained through `AuthContext`.
- A valid signed-in session is restored after refreshing the page.
- Users can securely sign out of their accounts.

**3. Protected Routes**

The Dashboard and Notes pages are restricted to authenticated users.

- Signed-out users attempting to access protected pages are redirected to Login.
- Unverified users cannot enter the workspace.
- Public-only routes prevent authenticated users from unnecessarily accessing Login and Register pages.
- Private pages remain inaccessible after signing out.

**4. Personal Notes Management**

Users can perform complete CRUD operations on their own notes:

- **Create:** Add a new note with a title and content.
- **Read:** View previously saved notes.
- **Update:** Edit an existing note.
- **Delete:** Remove notes that are no longer needed.

Each note contains the following fields:

- `title`
- `content`
- `userId`
- `createdAt`

Notes are stored in Cloud Firestore and displayed with the newest entries first.

**5. Firestore Security**

Security is enforced at the database level through Firestore Security Rules.

The rules ensure that:

- Only authenticated users can access the notes collection.
- The user's email address must be verified.
- Only valid `.ac.bd` institutional email addresses are accepted.
- Users can read and delete only their own notes.
- Users can create notes only under their own Firebase UID.
- Users cannot change the ownership of existing notes.
- Note titles and content must satisfy the defined validation limits.
- Public read and write access is denied by default.

---

## Technology Stack

The project uses modern frontend technologies and Firebase services.

| Technology              | Purpose                                          |
| ----------------------- | ------------------------------------------------ |
| React 19                | Building the user interface                      |
| Vite                    | Development server and build tool                |
| React Router 7          | Client-side routing                              |
| Tailwind CSS 4          | Styling and responsive layouts                   |
| ShadCN/UI               | Reusable interface components                    |
| Radix UI                | Accessible UI primitives                         |
| Lucide React            | Icons                                            |
| Firebase Authentication | User authentication                              |
| Cloud Firestore         | Cloud database and notes storage                 |
| Fontsource              | Self-hosted Plus Jakarta Sans and Fraunces fonts |
| Vercel                  | Application hosting and deployment               |

---

## Application Pages & Routes

Campus Workspace uses React Router to provide a smooth single-page application experience.

| Route        | Page      | Access      |
| ------------ | --------- | ----------- |
| `/`          | Home      | Public      |
| `/login`     | Login     | Public only |
| `/register`  | Register  | Public only |
| `/dashboard` | Dashboard | Protected   |
| `/notes`     | Notes     | Protected   |
| `*`          | Not Found | Public      |

### Application Navigation

The shared `Layout` component keeps the navigation and overall page structure consistent. The `Navbar` component provides route-aware navigation, an active-page indicator, and a responsive mobile menu.

Protected pages use authentication state from `AuthContext` to determine whether access should be granted.

---

## Project Structure

The source code is organized into separate folders based on functionality, making the project easier to understand, maintain, and extend.

```text
campus-workspace/
│
├── public/
│
├── src/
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

**Important files:**

- `App.jsx` — Defines the application's routes and page structure.
- `main.jsx` — Application entry point.
- `firebase.js` — Initializes Firebase using environment variables.
- `AuthContext.jsx` — Manages the authenticated user and loading state.
- `useNotes.js` — Handles Firestore note operations.
- `auth-utils.js` — Contains institutional email validation and friendly authentication error messages.
- `firestore.rules` — Defines database access permissions.
- `vercel.json` — Configures SPA routing for Vercel deployment.
- `.env.example` — Documents the required Firebase environment variables.

---

## Installation and Local Setup

Follow these steps to run Campus Workspace on your local machine.

### Prerequisites

Make sure the following are installed:

- Node.js 20 or newer
- npm
- Git
- A Firebase account

### 1. Clone the Repository

```bash
git clone <your-repository-url>
```

Navigate to the project directory:

```bash
cd campus-workspace
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the root directory by copying `.env.example`.

Add the Firebase configuration values from your Firebase project.

### 4. Start the Development Server

```bash
npm run dev
```

Vite will start the development server. Open the local URL displayed in the terminal, usually:

```text
http://localhost:5173
```

### 5. Build for Production

To generate an optimized production build:

```bash
npm run build
```

The generated files will be available in the `dist/` directory.

To test the production build locally:

```bash
npm run preview
```

---

## Environment Variables

Campus Workspace uses environment variables to configure Firebase without hardcoding project configuration into the source files.

Create a `.env` file in the project root and provide the following values:

| Variable                            | Firebase Configuration Property |
| ----------------------------------- | ------------------------------- |
| `VITE_FIREBASE_API_KEY`             | `apiKey`                        |
| `VITE_FIREBASE_AUTH_DOMAIN`         | `authDomain`                    |
| `VITE_FIREBASE_PROJECT_ID`          | `projectId`                     |
| `VITE_FIREBASE_STORAGE_BUCKET`      | `storageBucket`                 |
| `VITE_FIREBASE_MESSAGING_SENDER_ID` | `messagingSenderId`             |
| `VITE_FIREBASE_APP_ID`              | `appId`                         |

These values can be found in:

**Firebase Console → Project Settings → General → Your Apps → SDK Setup and Configuration**

Example `.env` structure:

```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

**Security considerations:**

- The actual `.env` file is included in `.gitignore`.
- Never commit the real `.env` file to GitHub.
- Do not include real environment values in the submitted project ZIP.
- Vite exposes variables prefixed with `VITE_` in the browser bundle. Firebase web configuration is not a server-side secret.
- Actual data protection is enforced through Firebase Authentication and Firestore Security Rules.
- If required configuration values are missing, the application displays a setup message rather than a blank screen.

---

## Firebase Configuration

The following setup is required to connect the application to Firebase.

### 1. Create a Firebase Project

1. Open the [Firebase Console](https://console.firebase.google.com/).
2. Select **Add Project**.
3. Enter a project name and complete the setup.

### 2. Register a Web Application

1. Open Project Settings.
2. Navigate to the General tab.
3. Select the Web icon (`</>`).
4. Register the application.
5. Copy the Firebase SDK configuration into your local `.env` file.

### 3. Enable Authentication Providers

Navigate to:

**Authentication → Sign-in Method**

Enable:

- Email/Password
- Google (optional)

### 4. Configure Email Verification

Navigate to:

**Authentication → Templates**

Check the Email Address Verification template to ensure users receive verification emails after registration.

### 5. Create Cloud Firestore

1. Open **Firestore Database**.
2. Select **Create Database**.
3. Choose Production Mode.
4. Complete the database setup.

The `notes` collection will be created automatically when the first note is saved. No additional collection is required.

### 6. Publish Firestore Security Rules

Navigate to:

**Firestore Database → Rules**

Copy the rules from the `firestore.rules` file in the project and publish them.

The rules are provided in the next section.

### 7. Add the Authorized Domain

After deploying the application, navigate to:

**Authentication → Settings → Authorized Domains**

Add the deployed Vercel domain:

```text
campus-workspace-two.vercel.app
```

This allows Firebase Authentication to work with the deployed application, including Google sign-in when enabled.

---

## Firestore Database Design

Campus Workspace uses a single Firestore collection named `notes`.

### Collection: `notes`

Each document represents an individual note created by a registered user.

| Field       | Data Type | Description                              |
| ----------- | --------- | ---------------------------------------- |
| `title`     | String    | Title of the note                        |
| `content`   | String    | Main note content                        |
| `userId`    | String    | Firebase Authentication UID of the owner |
| `createdAt` | Timestamp | Note creation timestamp                  |

### Example Document

```javascript
{
  title: "Data Structures - Binary Search Tree",
  content: "A Binary Search Tree is a binary tree...",
  userId: "firebase-auth-user-uid",
  createdAt: Timestamp
}
```

The `userId` field connects each note to its owner, allowing Firestore Security Rules to enforce user-specific access.

---

## Firestore Security Rules

The following rules protect the `notes` collection and enforce ownership and data validation.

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

### What These Rules Protect

| Security Check                  | Purpose                                                        |
| ------------------------------- | -------------------------------------------------------------- |
| Authentication required         | Blocks unauthenticated database requests                       |
| Verified email required         | Allows only verified accounts                                  |
| Institutional domain validation | Restricts access to `.ac.bd` email addresses                   |
| Ownership verification          | Prevents users from accessing other users' notes               |
| Field validation                | Rejects unexpected or invalid document fields                  |
| Title length validation         | Limits titles to 100 characters                                |
| Content length validation       | Limits note content to 5,000 characters                        |
| UID protection                  | Prevents changing note ownership                               |
| Timestamp protection            | Keeps the original creation timestamp unchanged during updates |
| Default deny                    | Blocks all access not explicitly permitted                     |

These rules provide database-level protection independently of the frontend interface.

---

## Deployment on Vercel

Campus Workspace is deployed using Vercel.

Follow these steps if you want to deploy the application again.

### 1. Push the Project to GitHub

Create a GitHub repository and push the project source code.

Make sure the actual `.env` file is not included in the repository.

### 2. Import the Repository into Vercel

1. Visit [Vercel](https://vercel.com/).
2. Select **Add New → Project**.
3. Import the GitHub repository.
4. Allow Vercel to detect the Vite configuration.

Recommended build settings:

| Setting          | Value           |
| ---------------- | --------------- |
| Framework Preset | Vite            |
| Build Command    | `npm run build` |
| Output Directory | `dist`          |
| Install Command  | `npm install`   |

### 3. Add Environment Variables

Open the project's Environment Variables settings and add all six Firebase variables:

- `VITE_FIREBASE_API_KEY`
- `VITE_FIREBASE_AUTH_DOMAIN`
- `VITE_FIREBASE_PROJECT_ID`
- `VITE_FIREBASE_STORAGE_BUCKET`
- `VITE_FIREBASE_MESSAGING_SENDER_ID`
- `VITE_FIREBASE_APP_ID`

Use the actual values from Firebase Console.

### 4. Deploy the Application

Click **Deploy** and wait for the production build to complete.

### 5. Configure Firebase Authorized Domains

Add the deployed Vercel domain to Firebase Authentication's Authorized Domains list.

### 6. Verify Direct Route Access

The project includes `vercel.json` to rewrite application routes to `index.html`.

This allows users to open routes such as `/dashboard` and `/notes` directly or refresh those pages without receiving a Vercel 404 error.

### 7. Redeploy After Configuration Changes

If environment variables are changed, redeploy the project so the updated configuration is included in the new production build.

**Live Application:** [Campus Workspace](https://campus-workspace-two.vercel.app/)

---

## Testing and Verification

The following checklist covers the main application features and security requirements.

### Application Navigation

- [ ] Home page loads successfully.
- [ ] Login page opens without authentication.
- [ ] Register page opens without authentication.
- [ ] Dashboard and Notes are protected.
- [ ] Unknown routes display the custom 404 page.
- [ ] Navigation highlights the active page.
- [ ] Mobile navigation works correctly.
- [ ] Direct route access and page refresh work on Vercel.

### Authentication

- [ ] Registration with a non-`.ac.bd` email address is rejected.
- [ ] Registration with a valid institutional email address succeeds.
- [ ] A verification email is sent after registration.
- [ ] Login before email verification is rejected.
- [ ] Login after verification successfully opens the Dashboard.
- [ ] Authentication state persists after refreshing the page.
- [ ] Google sign-in works when enabled and configured.
- [ ] Sign-out successfully ends the authenticated session.

### Notes Management

- [ ] A user can create a note.
- [ ] Saved notes appear on the Notes page.
- [ ] Existing notes can be edited.
- [ ] Notes can be deleted.
- [ ] Notes are sorted with the newest entries first.
- [ ] Note documents appear in the Firestore `notes` collection.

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
- [ ] Forms and navigation remain usable on smaller screens.
- [ ] Light and dark themes work correctly.
- [ ] Reduced-motion preferences are respected.

---

## Additional Implementation Notes

A few implementation decisions help keep the application lightweight and maintainable.

- Authentication state is managed through React Context rather than duplicated across individual pages.
- Firestore CRUD operations are grouped inside the `useNotes.js` custom hook.
- Reusable components reduce unnecessary duplication across the application.
- Notes are sorted on the client side, newest first, so no composite Firestore index is required for the current implementation.
- Passwords and authentication tokens are not manually stored in Firestore or `localStorage`.
- The selected visual theme is persisted using `localStorage`.
- Firebase configuration is supplied through environment variables.
- Missing Firebase configuration is handled through a dedicated `ConfigError` component.
- Firestore Security Rules provide an additional layer of protection beyond frontend route restrictions.
- The AI-assisted development process and relevant development notes are documented separately in `AI_DEVELOPMENT_LOG.md`.

---

## Learning Outcomes

Working on Campus Workspace provided practical experience with several important concepts in modern web development:

1. Building a React application using a component-based architecture.
2. Managing application state and passing data through props.
3. Implementing client-side navigation with React Router.
4. Creating reusable components and custom React hooks.
5. Designing responsive interfaces using Tailwind CSS.
6. Integrating ShadCN/UI components into a React project.
7. Implementing email/password and Google authentication with Firebase.
8. Managing authentication state using React Context.
9. Performing Create, Read, Update, and Delete operations with Cloud Firestore.
10. Protecting private routes and restricting access based on authentication status.
11. Writing Firestore Security Rules for user-specific data ownership.
12. Managing environment variables and deploying a production application through Vercel.

---

## Project Status

Campus Workspace brings together the frontend development requirements of MP5 and the Firebase integration requirements of MP6 in one complete application.

The project demonstrates how React, Firebase Authentication, and Cloud Firestore can work together to create a structured workspace with a responsive interface, institutional email verification, protected navigation, and private note management.

**Developed as part of Software Development I (CSE-2340), Mini Project 5–6.**

\<p align="center">
&#x20; \<strong>Campus Workspace\</strong>\<br/>
&#x20; A better-organized space for everyday learning.
&#x20; \<br/>\<br/>
&#x20; \<a href="[https://campus-workspace-two.vercel.app/](https://campus-workspace-two.vercel.app/)">Visit Live Application ↗\</a>
\</p>
