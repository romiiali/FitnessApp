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
- **Phase 3 (this version):** the prototype rebuilt as a React single-page app with reusable components.

## Tech Stack
- [Create React App](https://create-react-app.dev) (React 19)
- [Tailwind CSS v3.4](https://v3.tailwindcss.com) through PostCSS (no CDN)
- [React Router v6](https://reactrouter.com) for page navigation
- Recharts for the dashboard and profile charts

## Folder Structure
```
FitnessApp/
├── README.md
├── docs/
│   ├── wireframes/desktop/ , wireframes/mobile/   Figma wireframes (Phase 2)
│   ├── phase2-static-prototype/                    the old HTML pages, kept as evidence
│   └── phase3/                                     Phase 3 plan
├── backend/                                        mock data (JSON Server in Phase 4)
└── frontend/                                       the React app
    ├── public/index.html                           Google Fonts + Material Symbols
    ├── tailwind.config.js                          theme tokens (brand, accent, night, ice …)
    └── src/
        ├── App.js                                  all routes
        ├── components/layout/                      AppLayout, AuthLayout, Navbar, MobileDrawer, Footer …
        ├── components/forms/                       FormField, TextInput, SelectField, PasswordInput …
        ├── constants/navLinks.js                   one list of links for Navbar, Drawer and Footer
        ├── data/                                   mock data for every page
        ├── hooks/                                  useTheme, usePageTitle, …
        ├── utils/                                  format.js, validation.js, calc.js
        └── pages/                                  one folder per page with its own parts
```

## Setup

### Requirements
- [Node.js](https://nodejs.org) 18 or newer (includes npm)
- Any modern browser

### Run the app
```bash
git clone https://github.com/romiiali/FitnessApp.git
cd FitnessApp/frontend
npm install        # first time only, and after package.json changes
npm start          # opens http://localhost:3000
```

### Production build
```bash
cd frontend
npm run build      # output goes to frontend/build
```

### View the Phase 2 prototype
Open any file in `docs/phase2-static-prototype/` (for example `index.html`) in a browser.
It uses the compiled `css/output.css` next to it, so no build step is needed.

## Pages and Routes

| Route | Page | Layout | Owner |
|---|---|---|---|
| `/` | Home (landing) | AppLayout | Mohamed |
| `/login` | Sign in | AuthLayout | Mohamed |
| `/register` | Claim pass (register) | AuthLayout | Mohamed |
| `/food-log` | Log food | AppLayout | Mohamed |
| `/dashboard` | Dashboard (cards + charts) | AppLayout | Rahma |
| `/exercises` | Exercise library (search, filters, pagination) | AppLayout | Rahma |
| `/exercises/:id` | Routine / exercise detail | AppLayout | Rahma |
| `/routine-builder` | Routine builder | AppLayout | Lama |
| `/nutrition` | Nutrition plan | AppLayout | Lama |
| `/profile` | Profile and metrics | AppLayout | Lama |
| `*` | 404 page | AppLayout | Mohamed |

## Features
- **One navigation for every page:** `Navbar` (desktop links), `MobileDrawer` (collapsible menu with
  `aria-expanded`, Esc to close, focus kept inside) and `Footer` all read `constants/navLinks.js`.
  The current page is marked with `aria-current="page"` by `NavLink`.
- **Dark mode:** the moon button in the navbar toggles the `dark` class on `<html>`.
  The choice is saved in `localStorage` (`useTheme` hook).
- **Accessible forms:** every input goes through `FormField`, which links the label, hint and
  error message (`htmlFor`, `aria-describedby`, `aria-invalid`).
- **Login / Register validation:** Egyptian mobile numbers (10 digits, starting 10/11/12/15),
  6-digit passcodes, matching confirm field, terms checkbox. The first wrong field gets focus.
  After registering you go to the sign-in page with your number already filled in.
- **Food Log:** add, edit and remove meal items, auto-calculate calories from macros
  (4 / 4 / 9 kcal per gram), live totals against the 2,200 kcal daily budget, and save the meal
  to `localStorage`.

## Team Workflow
- Branches: `mido/*`, `rahma/*`, `lama/*`. Open a pull request into `master`; a teammate reviews before merging.
- Only edit files you own. Ask the owner (or open a small PR) to change a shared component.
- Components: PascalCase `.jsx`, one component per file, accept a `className` prop,
  icons are `aria-hidden`, icon-only buttons have an `aria-label`.
