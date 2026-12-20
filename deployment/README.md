# Deployment

Fit 99 has two parts that are deployed separately:

| Part | What it is | Where it can run |
|---|---|---|
| `frontend/` | Static React build (HTML, JS, CSS) | Vercel, Netlify, GitHub Pages |
| `backend/` | json-server (a Node.js process) | Render, Railway, or any Node host |

A static host serves **only** the frontend. If the API is not running somewhere public, the live
site loads but every page shows the "Cannot reach the Fit 99 server" error.

## Environment variable

| Name | Used in | Default |
|---|---|---|
| `REACT_APP_API_URL` | `frontend/src/services/apiClient.js` | `http://localhost:3001` |

Create React App reads it **at build time**, so set it before `npm run build`:

```bash
# frontend/.env.production.local (git-ignored)
REACT_APP_API_URL=https://your-api.onrender.com
```

A template is in `frontend/.env.example`. Restart `npm start` after changing a `.env` file.

## Live URL
| Part | Address |
|---|---|
| Frontend | _add after step 2_ |
| API | _add after step 1_ |

## 1. Deploy the API on Render (about 5 minutes)
The repository has a ready [`render.yaml`](../render.yaml) blueprint.
1. Sign in at [render.com](https://render.com) with GitHub.
2. **New → Blueprint**, pick this repository, then **Apply**. Render reads `render.yaml`:
   root `backend`, build `npm ci`, start `npm run start:render`
   (= `node seed.js --force && json-server db.json --host 0.0.0.0 --port $PORT`).
3. Open `https://<service>.onrender.com/exercises` to check it answers.

Notes:
- `db.json` is rebuilt from the seed files on every start, and the free plan sleeps after
  15 minutes of no traffic (the first request then takes about 30 s). Open the API link once
  before a demo.
- Passcodes are stored as plain text. Use demo accounts only.

## 2. Deploy the frontend on Vercel (or Netlify)
1. Sign in at [vercel.com](https://vercel.com) with GitHub → **Add New → Project** → pick this repository.
2. **Root directory:** `frontend` (Create React App is detected: build `npm run build`, output `build`).
3. **Environment variable:** `REACT_APP_API_URL` = the Render address from step 1 (no `/` at the end).
4. **Deploy.** Deep links like `/food-log/5/edit` work because of
   [`frontend/vercel.json`](../frontend/vercel.json) (Netlify uses [`frontend/public/_redirects`](../frontend/public/_redirects)).
5. Put both addresses in the **Live URL** table above and in the main README.

## CI/CD
- **CI:** [`.github/workflows/ci.yml`](../.github/workflows/ci.yml) runs on every push to `master` and every
  pull request: `npm ci`, all tests, and a production build (lint warnings fail it), then it seeds and
  starts the API and checks that `/exercises` and `/users/1` answer. Results are in the repository's
  **Actions** tab; the frontend build is saved as an artifact.
- **CD:** Render and Vercel redeploy by themselves on every push to `master`, so a merged pull request
  goes live without manual steps.

## Build locally
```bash
cd frontend
npm ci
npm run build        # output in frontend/build
npx serve -s build   # try the production build on http://localhost:3000
```
The API must also be running (`cd backend && npm start`).
