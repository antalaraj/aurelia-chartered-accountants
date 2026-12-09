# Deployment Guide — GitHub, Render & Vercel

## 1. GitHub Source Control

1. Ensure `main` holds the verified stable build and `feature/demo-build` tracks development commits.
2. Push both branches to the remote GitHub repository.

## 2. Backend Deployment on Render (Python Web Service)

1. Connect your GitHub repository in Render and select **New Web Service** (or use `render.yaml`).
2. Configure the service:
   - **Root Directory:** `backend`
   - **Runtime:** Python 3.12 (`PYTHON_VERSION=3.12.8`)
   - **Build Command:** `pip install -r requirements.txt`
   - **Start Command:** `uvicorn app.main:app --host 0.0.0.0 --port $PORT`
   - **Health Check Path:** `/api/health`
3. Set Environment Variables:
   - `ENVIRONMENT=production`
   - `FRONTEND_ORIGIN=https://<your-vercel-app>.vercel.app`
4. Verify deployment by requesting `GET https://<your-render-service>.onrender.com/api/health`.

## 3. Frontend Deployment on Vercel

1. Import the same GitHub repository in Vercel.
2. Configure project settings:
   - **Root Directory:** `frontend`
   - **Framework Preset:** `Vite`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
3. Set Environment Variable:
   - `VITE_API_BASE_URL=https://<your-render-service>.onrender.com`
4. `frontend/vercel.json` is included to provide SPA route fallback (`/(.*) -> /index.html`).
5. Trigger a redeploy if `VITE_API_BASE_URL` was added after the initial build so Vite embeds the URL at build time.
6. Update `FRONTEND_ORIGIN` on Render with the final Vercel production URL so CORS allows live browser requests.

## 4. Post-Deployment Smoke Verification Checklist

- [ ] Frontend URL loads with zero critical console errors
- [ ] `GET /api/health` returns `200 OK`
- [ ] `GET /api/practice-areas` and `GET /api/compliance` return JSON records to the frontend
- [ ] `POST /api/tax/estimate` computes and returns FY 2026–27 comparison
- [ ] `POST /api/consultations` validates input and returns a demo confirmation
- [ ] No CORS errors in browser DevTools
- [ ] Mobile layout renders cleanly without horizontal overflow
