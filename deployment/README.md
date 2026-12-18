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

## 1. Deploy the API (example: Render)
1. New → **Web Service** → connect the GitHub repository.
2. **Root directory:** `backend`
3. **Build command:** `npm install`
4. **Start command:** `npm run seed && npx json-server db.json --host 0.0.0.0 --port $PORT`
5. Open `https://<service>.onrender.com/users` to check it answers.

Notes:
- `db.json` is rebuilt from the seed files on every new deploy, and the free plan sleeps after
  15 minutes of no traffic (the first request then takes about 30 s).
- Passcodes are stored as plain text. Use demo accounts only.

## 2. Deploy the frontend (example: Vercel or Netlify)
1. **Root directory:** `frontend`
2. **Build command:** `npm run build`
3. **Output directory:** `build`
4. Add the environment variable `REACT_APP_API_URL` with the API address from step 1.
5. Add a rewrite so deep links like `/food-log/5/edit` load the app instead of a 404:
   - Netlify: a file `frontend/public/_redirects` with `/*  /index.html  200`
   - Vercel: a `frontend/vercel.json` with `{ "rewrites": [{ "source": "/(.*)", "destination": "/" }] }`

## Build locally
```bash
cd frontend
npm ci
npm run build        # output in frontend/build
npx serve -s build   # try the production build on http://localhost:3000
```
The API must also be running (`cd backend && npm start`).
