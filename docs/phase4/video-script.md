# Fit 99 – Demo Video Script (target 7 min, limit 5–8 min)

The course asks the video to show:
1. All user flows and all required pages
2. Live CRUD (create, read, update, delete)
3. State persistence (refresh keeps the data)
4. Responsive layouts (desktop and mobile)
5. A brief overview of the code structure

The checklist at the end maps each requirement to its timestamp.

> The lines under **Say** are speaking notes. Put them in your own words before recording.
> The course rules (13, 15) treat AI-written deliverables as misconduct, and the TA can ask any of you about any part.

---

## Before recording
- `cd backend && npm run reset`, then `npm start`, and `cd frontend && npm start`.
- Use Chrome at 1280 px wide with the zoom at 110 % so text is readable. Close other tabs and turn off notifications.
- Log out first, start in light mode, and open DevTools with the device toolbar ready (but hidden).
- Record each person's part separately (OBS or the Windows Game Bar) and join the clips. If a take goes wrong, record it again.
- Keep the music low, or use none. Speak slowly.

---

## Part 1 · Mido (0:00 – 2:30)

### 0:00 Intro (Home page)
**Show:** `/` home page and scroll it once.
**Say:** "Hi, we're Mohamed Sherif, Rahma Ali and Lama Zourob. This is Fit 99, a fitness and workout planner for SW 302. You plan routines, log workouts and meals, and track progress. It's built with React, Tailwind installed locally (not the CDN), React Router, Recharts, and json-server as a mock REST API."

### 0:30 Protected route
**Show:** type `/dashboard` in the address bar. The app redirects to `/login`.
**Say:** "Member pages are protected. A signed-out user is sent to the login page."

### 0:45 Register, with validation
**Show:**
- On `/register`, submit the empty form: errors appear under each field and the first one gets focus.
- Enter a wrong phone number, and a passcode that doesn't match the confirmation.
- Fix them and create the account. A toast appears and the navbar shows the new name.

**Say:** "Every form has field-level validation. The account is saved through a POST to json-server, and the session is stored in AuthContext and localStorage."

### 1:15 Login, persistence and logout
**Show:**
- Log out.
- Log in as Omar (100 482 1937 / 992482), or use the Fast athlete login button.
- Refresh the page: you're still signed in.

**Say:** "Refreshing keeps the session, because AuthContext reloads it from localStorage."

### 1:35 Food Log CRUD
**Show:**
- Add a meal. The skeleton shows while it loads, then a toast.
- Edit the meal: the form opens pre-filled. Save it.
- Delete it: the confirm dialog appears, then a toast.
- Refresh: the change is still there.

**Say:** "This is full CRUD against the API: GET, POST, PATCH and DELETE, all through one apiClient file."

### 2:05 Code structure (VS Code)
**Show:** the folder tree `frontend/src/{components, pages, context, services, hooks, utils}`, plus `backend/seed`, `/tests`, `/deployment` and `/docs`.
**Say:** "Pages call services, and services call apiClient, which is the only file that uses fetch. It checks response.ok and throws an ApiError, so each page can show an error state with Retry. Shared state lives in three contexts: Auth, Toast and Theme."

---

## Part 2 · Rahma (2:30 – 5:00)

### 2:30 Exercise library
**Show:**
- Open `/exercises`. The skeleton cards show first.
- Type in search: results update after a short pause (debounced).
- Filter by muscle group, equipment and difficulty, and change the sort.
- Use the pagination.
- Search for something with no results: the empty state appears.

**Say:** "Exercises and programs come from the API. Search is debounced and filters combine."

### 3:05 Exercise detail
**Show:**
- Open Barbell Bench Press: steps, target muscles, safety tips, embedded video, and the history panel.
- Click Add to Routine, pick a routine, set the sets and reps, and add it. A toast appears.

**Say:** "The detail page loads by route parameter. The modal PATCHes the routine's rows, and the history panel comes from the workout logs."

### 3:35 Exercise CRUD (the Form Page)
**Show:**
- Click Add Exercise and submit it empty: errors appear and the first field gets focus.
- Fill it in with a YouTube embed link and save. You land on the new detail page.
- Click Edit: the form is pre-filled. Change the sets and save.
- Click Delete: the confirm dialog appears, then a toast, then you're back at the list.
- Point out that club exercises have no Edit button.

**Say:** "One form page handles both add and edit. Only the person who created an exercise can change it."

### 4:15 Error handling
**Show:**
- Stop the backend terminal and refresh `/exercises`: the error message appears with a Retry button.
- Start the backend again and click Retry.

**Say:** "Network errors show a clear message instead of failing silently."

### 4:30 Dashboard
**Show:**
- Open `/dashboard`: the summary cards (total workouts, streak, calories), the weekly bar chart with the metric switch, and the muscle doughnut chart.

**Say:** "The numbers aren't hard-coded. Pure functions in utils/stats.js calculate them from the workout logs, so logging a workout changes them, as Lama will show next."

---

## Part 3 · Lama (5:00 – 7:30)

### 5:00 Routine Builder
**Show:**
- In `/routine-builder`, create a routine.
- Add movements and reorder them.
- Save it with a wrong value (for example, RPE 12) to show the validation message.
- Reopen the routine and delete one.

**Say:** "Routines are fully CRUD and survive a refresh."

### 5:40 Log a workout
**Show:**
- Start a session.
- Tick the set checkboxes; the rest timer runs between sets.
- Finish the workout: a toast, then you're taken to the dashboard, where the cards and charts now show the new workout.
- Export the history as CSV or JSON and open the file.

**Say:** "This connects the whole flow: routine, then workout, then dashboard, then export."

### 6:25 Nutrition and Profile
**Show:**
- Nutrition targets and the hydration log.
- On Profile: edit the profile (the navbar updates through context), log your weight, and switch the chart between 30 days, 90 days and Yearly.

### 6:55 Responsive and accessibility
**Show:**
- Turn on DevTools device mode at 375 px: open the collapsible navigation drawer, then show the dashboard and exercise cards on the phone layout.
- Toggle dark mode and refresh: the theme is still applied.
- Press Tab through the navbar and open a modal; press Esc to close it.

**Say:** "Every page works on mobile, with touch-sized buttons for use in the gym. The theme is saved in localStorage, and everything works with the keyboard."

### 7:20 Outro (all three)
**Say:** "Thanks for watching. That's Fit 99." Show the GitHub repo link on screen.

---

## Requirement checklist (tick before uploading)

| Course requirement | Where in the video |
|---|---|
| All required pages: Home, Login, Register, Dashboard, List, Detail, Form, plus extras (Builder, Nutrition, Food Log, Profile) | 0:00 – 6:55 |
| Live CRUD (create, read, update, delete) | 1:35 Food Log · 3:35 Exercises · 5:00 Routines |
| Confirmation before delete | 1:35, 3:35 |
| Protected routes and auth | 0:30, 1:15 |
| State persistence | 1:15 session · 1:35 refresh · 6:55 theme |
| Validation with field-level errors | 0:45, 3:35, 5:00 |
| Loading, empty and error states | 2:30, 4:15 |
| Dashboard with 2 charts and summary cards | 4:30, 5:40 |
| Desktop and mobile | whole video · 6:55 |
| Code structure overview | 2:05 |
| Length 5–8 min | target 7:30 |

**Upload:** export as MP4 (1080p). Upload it to Drive or YouTube (Unlisted) and **check the link opens in a signed-out browser**. Put the link in the README and on Moodle.
