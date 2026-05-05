<div align="center">

<img src="public/favicon.svg" alt="AuthVault" width="72" height="72" />

# AuthVault

**A production-grade authentication flow — built with React, TypeScript, Vite & Tailwind CSS.**

[![React](https://img.shields.io/badge/React-18.3-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.2-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-5.3-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![FreeAPI](https://img.shields.io/badge/API-FreeAPI-0ea5e9?style=flat-square)](https://freeapi.app/)
[![License: MIT](https://img.shields.io/badge/License-MIT-0ea5e9?style=flat-square)](./LICENSE)

[Live Demo](#) &nbsp;·&nbsp; [Report Bug](../../issues) &nbsp;·&nbsp; [Request Feature](../../issues)

</div>

---

## Overview

**AuthVault** is a complete, real-world authentication application demonstrating a full auth lifecycle on the frontend — registration, login, session restoration, profile display, and logout — all wired to the [FreeAPI Authentication Module](https://freeapi.app).

The project features a refined **dark cyber-industrial UI** with a split-panel layout, animated session indicators, toast notification system, and a fully protected dashboard that renders logged-in user data.

> Built as part of the FreeAPI frontend cohort. Demonstrates real API integration, context-based state management, TypeScript discipline, and polished UI/UX design.

---

## Screenshots

> _Add screenshots after deploying. Replace the placeholder paths below._

| Login Screen                      | Register Screen                         | Dashboard                                 |
| --------------------------------- | --------------------------------------- | ----------------------------------------- |
| ![Login](./screenshots/login.png) | ![Register](./screenshots/register.png) | ![Dashboard](./screenshots/dashboard.png) |

---

## Features

- **Full Auth Lifecycle** — Register, login, session restore on page load, and logout
- **Cookie-Based Sessions** — `credentials: 'include'` ensures cookies are sent with every request
- **Session Persistence** — `GET /current-user` called on mount to silently restore an active session
- **Role Selection** — Choose `USER` or `ADMIN` role at registration via a styled toggle
- **Protected Dashboard** — User profile, ID, role, and join date rendered from the API
- **Toast Notification System** — Non-blocking, auto-dismissing success/error/info toasts
- **Form Validation** — Client-side field validation with per-field error messages before API calls
- **Password Visibility Toggle** — Show/hide password with icon button
- **Loading States** — Spinner on all async operations; bouncing dots on session initialization
- **Autofill Styling** — Custom CSS overrides browser autofill background flicker
- **Responsive Layout** — Full split-panel on desktop; stacked single-column on mobile
- **Zero Emoji** — All visual indicators use [Lucide React](https://lucide.dev/) icons

---

## Tech Stack

| Layer      | Technology                                      |
| ---------- | ----------------------------------------------- |
| Framework  | [React 18](https://react.dev/)                  |
| Language   | [TypeScript 5](https://www.typescriptlang.org/) |
| Build Tool | [Vite 5](https://vitejs.dev/)                   |
| Styling    | [Tailwind CSS 3](https://tailwindcss.com/)      |
| Icons      | [Lucide React](https://lucide.dev/)             |
| Fonts      | Syne · Instrument Sans · JetBrains Mono         |
| API        | [FreeAPI Auth Module](https://freeapi.app/)     |
| State      | React Context + custom hooks                    |

---

## Project Structure

```
auth-app/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── AuthLayout.tsx      # Split-panel page shell with animated decoration
│   │   ├── Button.tsx          # Reusable button — primary / ghost / danger variants
│   │   ├── Dashboard.tsx       # Protected profile view + logout
│   │   ├── Input.tsx           # Controlled input with icon, label, error, show-password
│   │   ├── LoadingScreen.tsx   # Full-page session restore indicator
│   │   ├── LoginForm.tsx       # Login form with validation
│   │   ├── RegisterForm.tsx    # Register form with role selector
│   │   └── ToastContainer.tsx  # Toast notification renderer
│   ├── hooks/
│   │   ├── useAuth.tsx         # Auth context — user, login, register, logout, initializing
│   │   └── useToast.tsx        # Toast context — add/remove with auto-dismiss
│   ├── types/
│   │   └── index.ts            # Shared TypeScript interfaces
│   ├── utils/
│   │   └── api.ts              # Fetch wrapper — credentials, error handling, base URL
│   ├── App.tsx                 # Root router — auth view switcher / dashboard
│   ├── index.css               # Tailwind directives + autofill + scrollbar overrides
│   └── main.tsx                # Entry point — mounts providers
├── index.html
├── tailwind.config.js
├── postcss.config.js
├── vite.config.ts
└── tsconfig.json
```

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18+
- npm v9+

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/your-username/auth-vault.git

# 2. Enter the directory
cd auth-vault

# 3. Install dependencies
npm install

# 4. Start the dev server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

---

## Available Scripts

| Command           | Description                                       |
| ----------------- | ------------------------------------------------- |
| `npm run dev`     | Start Vite development server with HMR            |
| `npm run build`   | Type-check with `tsc`, then bundle for production |
| `npm run preview` | Preview the production build locally              |

---

## API Reference

All requests go to `https://api.freeapi.app/api/v1/users`.  
Cookies are sent automatically via `credentials: 'include'`.

### Register

```
POST /register
```

```json
{
  "username": "doejohn",
  "email": "user@domain.com",
  "password": "test@123",
  "role": "USER"
}
```

### Login

```
POST /login
```

```json
{
  "username": "doejohn",
  "password": "test@123"
}
```

### Get Current User

```
GET /current-user
```

Returns the profile of the currently authenticated user (requires active session cookie).

### Logout

```
POST /logout
```

Clears the session cookie server-side.

---

## Auth Flow

```
App mounts
  └─ GET /current-user
        ├─ 200 OK   → restore user → show Dashboard
        └─ 401      → show Login / Register form

Register → POST /register → success → redirect to Login
Login    → POST /login    → success → restore user → show Dashboard
Logout   → POST /logout   → clear user state → show Login
```

---

## Design System

The UI follows a **void-space cyber-industrial** aesthetic — deep near-black backgrounds, electric blue accents, monospace metadata, and scan-line animations.

| Token           | Value        | Usage                        |
| --------------- | ------------ | ---------------------------- |
| `void-950`      | `#020408`    | Page background              |
| `void-900`      | `#060d16`    | Card / input background      |
| `void-700`      | `#122438`    | Borders                      |
| `electric-500`  | `#0ea5e9`    | Primary accent, CTAs, glows  |
| `electric-400`  | `#38bdf8`    | Hover states, brand text     |
| `signal-green`  | `#4ade80`    | Success / active badges      |
| `signal-red`    | `#f87171`    | Error states, danger buttons |
| Syne            | Display font | Headings — heavy, geometric  |
| Instrument Sans | Body font    | UI text — clean, readable    |
| JetBrains Mono  | Mono font    | Labels, IDs, metadata        |

---

## Contributing

Pull requests are welcome.

```bash
git checkout -b feature/your-feature
git commit -m "feat: describe your change"
git push origin feature/your-feature
```

Please keep components typed, props explicit, and UI consistent with the existing design language.

---

## License

Distributed under the **MIT License**. See [`LICENSE`](./LICENSE) for details.

---

## Acknowledgements

- [FreeAPI.app](https://freeapi.app/) — Free public API for learning projects
- [Lucide Icons](https://lucide.dev/) — Clean, consistent icon library
- [Tailwind CSS](https://tailwindcss.com/) — Utility-first CSS framework
- [Vite](https://vitejs.dev/) — Next-generation frontend tooling

---

<div align="center">

Made with care · [FreeAPI Cohort Project](https://freeapi.app/)

</div>
