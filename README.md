# Fit 99 – Fitness & Workout Planner

SW 302 User Interface Development · Course Project · Fall 2026

## Team Members
- Mohamed Sherif Farouk 202401051
- Rahma Ali 202400365
- Lama Omar Zourob 202001711

## Description
A web app to plan workout routines, log exercises and meals, and track progress over time
across the Fit 99 gyms in Cairo.

- **Phase 2:** UI/UX design (Figma wireframes) and a static HTML + Tailwind prototype of 10 pages.
- **Phase 3:** the prototype rebuilt as a React single-page app with reusable components.
- **Phase 4 (this version):** a mock REST API (json-server), real sign-in with protected pages,
  and full create / read / update / delete for each person's data.

> **Login is simulated.** json-server stores passcodes as plain text, so use only the demo
> accounts below (or a test account you create). Never use a real password.

## Tech Stack
- [Create React App](https://create-react-app.dev) (React 19)
- [Tailwind CSS v3.4](https://v3.tailwindcss.com) through PostCSS (no CDN)
- [React Router v6](https://reactrouter.com) for page navigation and protected routes
- [Recharts](https://recharts.org) for charts
- [json-server 0.17.4](https://github.com/typicode/json-server/tree/v0.17.4) as the mock REST backend
- The built-in `fetch()` for requests, React Context for shared state

## Setup

### Requirements
- [Node.js](https://nodejs.org) 18 or newer (includes npm)
- Any modern browser

### First time
```bash
git clone https://github.com/romiiali/FitnessApp.git
cd FitnessApp
cd backend  && npm install && cd ..
cd frontend && npm install && cd ..
```

### Run the app (two terminals)
**Terminal 1, the API** (http://localhost:3001):
```bash
cd backend
npm start
```
The first start builds `backend/db.json` from the files in `backend/seed/`.
After that your changes are kept between restarts.

**Terminal 2, the React app** (http://localhost:3000):
```bash
cd frontend
npm start
```

### Useful backend commands
| Command | What it does |
|---|---|
| `npm start` | Runs the API with a 600 ms delay, so loading skeletons can be seen |
| `npm run start:fast` | Runs the API with no delay |
| `npm run reset` | Throws away all changes and rebuilds `db.json` from the seed files (run this before recording the demo) |

### Demo accounts
| Account | Phone | Passcode |
|---|---|---|
| Omar Hassan (athlete, has meal history) | 100 482 1937 | 992482 |
| Karim Adel (coach) | 101 555 0142 | 123456 |

The "Fast athlete login" buttons on the sign-in page fill these in for you.

### Production build
```bash
cd frontend
npm run build      # output goes to frontend/build
```
See [`deployment/README.md`](deployment/README.md) for the environment variable and hosting steps.

## Pages and Routes

| Route | Page | Signed in? | Owner |
|---|---|---|---|
| `/` | Home (landing) | no | Mohamed |
| `/login` | Sign in | no | Mohamed |
| `/register` | Claim pass (register) | no | Mohamed |
| `/food-log` | Log a new meal | **yes** | Mohamed |
| `/food-log/:id/edit` | Edit or delete a saved meal | **yes** | Mohamed |
| `/dashboard` | Dashboard (cards + charts) | **yes** | Rahma |
| `/exercises` | Exercise library | **yes** | Rahma |
| `/exercises/:id` | Exercise detail | **yes** | Rahma |
| `/routine-builder` | Routine builder | **yes** | Lama |
| `/nutrition` | Nutrition plan | **yes** | Lama |
| `/profile` | Profile and metrics | **yes** | Lama |
| `*` | 404 page | no | Mohamed |

Opening a "yes" page while signed out sends you to `/login`; after signing in you go straight back
to the page you wanted.

## API (json-server, port 3001)

| Collection | Main fields | Used by |
|---|---|---|
| `users` | name, phone, email, passcode, goal, branch, plan, tier, targets | Login, Register, Navbar, Profile |
| `meals` | userId, date, window, time, status (logged / planned), items[], totals | Food Log, Nutrition |
| `exercises`, `programs` | exercise library and programs | Exercises, Detail |
| `routines`, `workoutLogs` | saved routines and finished workouts | Builder, Dashboard |
| `hydrationLogs`, `bodyMetrics` | water and body measurements | Nutrition, Profile |

Examples: `GET /meals?userId=1&date=2026-12-18`, `POST /meals`, `PATCH /meals/5`, `DELETE /meals/5`.
Dates are always local `YYYY-MM-DD` text, made by `frontend/src/utils/date.js`.

## How data moves
```
Read:  Page → useFetch → services/xxxService.js → services/apiClient.js → json-server :3001
Write: Page → await service.createX(...) → OK: success toast, then navigate or refetch
                                          → failed: error toast, the form keeps its values
```
- Pages never call `fetch()` directly; only `apiClient.js` does. It checks `response.ok` and turns
  "server unreachable", "404" and other errors into readable messages.
- Every page that loads data shows a **loading** skeleton, an **error** box with Retry, an
  **empty** message, or the **data**.
- Every save button is disabled while its request runs. Deleting a saved record always asks first
  (`ConfirmDialog`).

## Global state (React Context)
All three providers wrap the app in `frontend/src/index.js`.

| Context | Gives | Why it is global |
|---|---|---|
| `AuthContext` | `user, loading, error, login, register, logout, updateUser, retry` | Navbar, protected routes and every page need the signed-in user. Only the user's **id** is saved in `localStorage` (key `fit99-user-id`); on refresh the user is loaded again from the API. |
| `ToastContext` | `showToast(text, "success" \| "error" \| "info")` | One toast on screen that survives page changes. |
| `ThemeContext` | `theme, isDark, toggleTheme` | Navbar, drawer and charts share one light/dark value (saved as `fit99-theme`). |

Page data (meals, exercises…) stays inside each page and is fetched again when the page opens,
so it is always up to date.

## Folder Structure
```
FitnessApp/
├── README.md
├── backend/                 json-server API
│   ├── package.json         start / reset scripts
│   ├── seed.js              builds db.json from seed/ (db.json is git-ignored)
│   └── seed/                one seed file per collection (users.js, meals.js …)
├── deployment/README.md     environment variable, build and hosting steps
├── tests/                   automated tests (*.test.jsx)
├── docs/
│   ├── wireframes/          Figma wireframes (Phase 2)
│   ├── phase2-static-prototype/
│   └── phase3/              plans
└── frontend/                the React app
    ├── .env.example         REACT_APP_API_URL
    └── src/
        ├── App.js           all routes (member pages inside <ProtectedRoute>)
        ├── index.js         Router + Theme, Toast and Auth providers
        ├── context/         AuthContext, ToastContext, ThemeContext
        ├── services/        apiClient + one service per collection
        ├── hooks/           useFetch, usePageTitle, useDebounce …
        ├── components/      layout/, forms/, ui/, charts/, data-display/
        ├── constants/       navLinks.js
        ├── data/            fixed form options (branches, meal windows …)
        ├── utils/           date, format, validation, calc
        └── pages/           one folder per page with its own parts
```

## Features
- **Real sign-in:** login looks the phone up with `GET /users?phone=…` and compares the passcode in
  code (it never goes in a URL). Wrong details show "Wrong phone number or passcode." under the field.
- **Register:** both tabs ask for the phone (login uses it); a number that is already registered
  shows an error under the phone field. New accounts start with empty data.
- **Protected routes:** `ProtectedRoute` shows a spinner while the session loads, sends signed-out
  visitors to `/login`, and shows an error with Retry if the server is down.
- **Food Log CRUD:** create a meal (POST), open it again at `/food-log/:id/edit` (GET), change it
  (PATCH) or delete it after a confirmation (DELETE). "Consumed today" adds up the user's other
  logged meals of that date. A meal marked as eaten cannot have a future date.
- **One navigation for every page:** `Navbar`, `MobileDrawer` and `Footer` all read
  `constants/navLinks.js`; the user chip and Log out button come from `AuthContext`.
- **Dark mode** shared through `ThemeContext`.
- **Accessible forms:** every input goes through `FormField`, which links the label, hint and
  error (`htmlFor`, `aria-describedby`, `aria-invalid`). The first wrong field gets focus.

## Team Workflow
- Branches: `mido/*`, `rahma/*`, `lama/*`. Open a pull request into `master`; a teammate reviews before merging.
- Only edit files you own. `App.js`, `index.js` and `package.json` are shared: tell the group first and keep that PR small.
- Components: PascalCase `.jsx`, one component per file, accept a `className` prop,
  icons are `aria-hidden`, icon-only buttons have an `aria-label`.
