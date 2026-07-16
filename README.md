# 💡 IdeaSpark — Startup Idea Collaboration System

A modern, full-stack web application where entrepreneurs, students, and innovators can **share startup ideas**, **discover** ideas from others, **collaborate through comments**, and **manage their own submissions**.

Built with **React (Vite + JS)**, **Firebase Authentication**, **Cloud Firestore**, and **Bootstrap 5**.

---

## 🚀 Features

- 🔐 **Authentication** — Register, Login, Logout with Firebase Auth (Email/Password)
- 🛡️ **Protected Routes** — Dashboard, Create, Details, Profile require login
- 💡 **Startup Ideas CRUD** — Create, Read, Update, Delete ideas with Firestore
- 💬 **Comments** — Add and delete comments per idea (Firestore subcollections)
- 🔍 **Search & Filter** — Live search by title/description + category filter tabs
- 👤 **Profile** — View your submissions, edit display name, role, bio, skills
- 🎨 **Premium UI** — Glassmorphism, gradient buttons, staggered animations, toast notifications
- 📱 **Responsive** — Mobile-first Bootstrap 5 grid layout

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18 (Vite + JS) |
| Routing | React Router DOM v7 |
| Styling | Bootstrap 5 + Custom CSS |
| Icons | React Icons |
| Auth | Firebase Authentication |
| Database | Cloud Firestore |
| Fonts | Outfit + Plus Jakarta Sans (Google Fonts) |

---

## 📁 Project Structure

```
src/
├── components/
│   ├── Layout.jsx          # App shell with Navbar + Outlet + Footer
│   ├── Navbar.jsx          # Responsive nav with auth-aware links
│   └── ProtectedRoute.jsx  # Redirects unauthenticated users
├── context/
│   └── AuthContext.jsx     # Firebase auth state, signup/login/logout
├── hooks/
│   └── useAuth.js          # Custom hook to consume AuthContext
├── pages/
│   ├── Home.jsx            # Public landing page
│   ├── Login.jsx           # Firebase email/password login
│   ├── Register.jsx        # Firebase account creation
│   ├── Dashboard.jsx       # Idea feed with search & category filter
│   ├── CreateIdea.jsx      # Idea submission form + live preview
│   ├── IdeaDetails.jsx     # Full pitch view + Firestore comments
│   ├── EditIdea.jsx        # Owner-only idea edit form
│   ├── Profile.jsx         # User profile & own submissions
│   └── NotFound.jsx        # 404 page
├── services/
│   ├── ideaService.js      # Firestore CRUD for ideas collection
│   └── commentService.js   # Firestore CRUD for comments subcollection
├── firebase.js             # Firebase initialization + exports
├── App.jsx                 # Router config with protected routes
├── main.jsx                # React DOM entry + Bootstrap imports
└── index.css               # Custom design system (premium CSS)
```

---

## ⚙️ Setup & Installation

### Prerequisites
- Node.js v18+ and npm installed
- A [Firebase](https://firebase.google.com/) project with:
  - **Authentication** enabled (Email/Password provider)
  - **Cloud Firestore** database created (start in **test mode** or apply the rules below)

---

### 1. Clone or Open the Project

```bash
cd Startup
npm install
```

---

### 2. Configure Firebase

1. Go to [Firebase Console](https://console.firebase.google.com/) → Your Project → **Project Settings** → **Your Apps** → **Web App**
2. Copy the `firebaseConfig` credentials
3. In the project root, create a file named **`.env.local`**:

```env
VITE_FIREBASE_API_KEY=AIza...
VITE_FIREBASE_AUTH_DOMAIN=your-app.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-app
VITE_FIREBASE_STORAGE_BUCKET=your-app.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=1:123456789:web:abc123
```

> ⚠️ Never commit `.env.local` to version control. It is already in `.gitignore`.

---

### 3. Apply Firestore Security Rules

In the **Firebase Console** → **Firestore Database** → **Rules**, paste the contents of [`firestore.rules`](./firestore.rules):

```js
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /ideas/{ideaId} {
      allow read: if request.auth != null;
      allow create: if request.auth != null && request.resource.data.createdBy == request.auth.token.email;
      allow update, delete: if request.auth != null && resource.data.createdBy == request.auth.token.email;
    }
    match /ideas/{ideaId}/comments/{commentId} {
      allow read: if request.auth != null;
      allow create: if request.auth != null && request.resource.data.author == request.auth.token.email;
      allow delete: if request.auth != null && resource.data.author == request.auth.token.email;
    }
  }
}
```

---

### 4. Create a Firestore Composite Index

> The app queries ideas by `createdBy` + `createdDate` for the Profile page. You may need to create a composite index.

In the Firebase Console → **Firestore** → **Indexes** → **Composite**, add:
- Collection: `ideas`
- Field 1: `createdBy` (Ascending)
- Field 2: `createdDate` (Descending)

Firebase will also show you a direct link to create the index in your browser console the first time you load the Profile page.

---

### 5. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

### 6. Build for Production

```bash
npm run build
```

The optimized output will be in the `/dist` folder.

---

## 📋 Available Routes

| Route | Access | Description |
|---|---|---|
| `/` | Public | Landing page |
| `/login` | Public | Sign in form |
| `/register` | Public | Create account form |
| `/dashboard` | 🔐 Auth | Browse all startup ideas |
| `/create-idea` | 🔐 Auth | Submit a new pitch |
| `/ideas/:id` | 🔐 Auth | View pitch details + comments |
| `/ideas/:id/edit` | 🔐 Owner | Edit your own pitch |
| `/profile` | 🔐 Auth | View/edit your profile & pitches |
| `*` | Public | 404 Not Found |

---

## 🔥 Firebase Services Used

| Service | Purpose |
|---|---|
| Firebase Authentication | Email/Password sign-up, sign-in, sign-out |
| Cloud Firestore | `ideas` collection + `comments` subcollection |

---

## 🎨 Design Highlights

- **Glassmorphism** dark cards with backdrop blur
- **Gradient buttons** with hover shimmer and lift animation
- **Staggered card entrance** animations on the Dashboard
- **Toast notifications** sliding in from the right
- **Line-clamp** text truncation on cards
- **Skeleton shimmer** loading placeholders
- **Google Fonts**: Outfit (headings) + Plus Jakarta Sans (body)

---

## 👨‍💻 Development Notes

- All Firebase credentials are stored in `.env.local` (never committed)
- Firestore security rules ensure users can only edit/delete their own content
- The `commentService.js` uses Firestore subcollections under each idea document
- The `ideaService.js` uses `serverTimestamp()` for accurate created dates

---

*Built as a complete cloud computing project demonstrating Firebase Backend-as-a-Service with a modern React frontend.*
