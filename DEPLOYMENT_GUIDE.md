# Deployment Guide — GitHub & Unified Vercel Deployment

## 1. GitHub Source Control

1. `main` holds the verified stable build and `feature/demo-build` tracks development commits.
2. Push changes to `https://github.com/antalaraj/aurelia-chartered-accountants`.

## 2. Unified Single-Project Deployment on Vercel (Frontend + FastAPI Backend)

This repository includes a root `vercel.json` configured with **Vercel Services** so both the Vite React frontend (`frontend/`) and the FastAPI Python backend (`backend/main.py`) deploy inside **one Vercel project**:

- **Root Directory:** `.` (leave as repository root — do **not** set to `backend` or `frontend`)
- **Framework Preset:** `Services` (auto-detected from root `vercel.json`)
- **Routing:**
  - `/api/(.*)` → routed automatically to `aurelia-co-api` (`backend/main.py:app`)
  - `/(.*)` → routed to `frontend` (`frontend/`, Vite SPA)
- **Environment Variables:**
  - `VITE_API_BASE_URL` is **not required** (empty string uses same-origin `/api/...` requests automatically).
  - Optional: `ENVIRONMENT=production`, `FRONTEND_ORIGIN=https://<your-vercel-domain>.vercel.app` (Vercel deployment hostnames are also read automatically from `VERCEL_URL`).

## 3. Alternative Separate Render Backend (Optional)

If deploying the backend separately on Render instead, `render.yaml` remains available (`Root Directory: backend`, `uvicorn app.main:app --host 0.0.0.0 --port $PORT`).

## 4. Post-Deployment Smoke Verification Checklist

- [ ] Root Vercel URL loads cleanly with zero console errors
- [ ] `GET https://<your-app>.vercel.app/api/health` returns `200 OK`
- [ ] `GET /api/practice-areas` and `GET /api/compliance` return JSON records
- [ ] `POST /api/tax/estimate` computes FY 2026–27 comparison
- [ ] `POST /api/contact` validates and records enquiries
- [ ] Mobile layout renders cleanly without horizontal overflow
