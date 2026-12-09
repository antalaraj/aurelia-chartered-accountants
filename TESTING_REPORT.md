# Testing Report — Aurelia & Co. Demonstration Platform

## 1. Automated Backend Suite (Pytest)

- **Command:** `.\.venv\Scripts\python.exe -m pytest -v` (in `backend/`)
- **Environment:** Python 3.13.14, FastAPI 0.115.6, Pydantic 2.10.4, Pytest 8.3.4
- **Result:** **13 passed in 4.40s** (0 failed)

### Covered Test Cases
- `tests/test_api.py` (8 tests):
  - `GET /api/health` returns `200 OK` and `json-demo-and-in-memory` storage indicator
  - `GET /api/practice-areas` returns 4 practice verticals
  - `GET /api/compliance?category=GST&sort=asc` filters and sorts compliance items
  - `GET /api/partners` returns 3 illustrative partner profiles
  - `GET /api/insights?category=Taxation` filters insights
  - `POST /api/tax/estimate` computes FY 2026–27 New vs Old regime totals
  - `GET /api/workspace/overview`, `GET /api/workspace/tasks`, `PATCH /api/workspace/tasks/{task_id}` toggles and restores task state
  - `POST /api/consultations` validates invalid email/name (`422`) and confirms valid demo submission (`200`, `AUR-DEMO-*`, `demo_mode: true`)
- `tests/test_tax_service.py` (5 tests):
  - Resident salaried ₹12,75,000 yields `₹0` tax under New Regime (`₹75,000` std. deduction + `₹60,000` Sec 87A rebate)
  - Marginal relief just above `₹12,00,000` taxable income caps base tax to excess income
  - Non-resident taxpayer receives no Section 87A rebate
  - Resident super-senior (80+) exemption up to `₹5,00,000` under Old Regime
  - New Regime surcharge capped at `25%` vs Old Regime `37%` above `₹5 Cr`

## 2. Automated Frontend Suite (TypeScript + Vitest + Vite Build)

- **TypeScript Strict Check:** `node ./node_modules/typescript/bin/tsc -b` — **Passed (0 errors)**
- **Vitest Suite:** `node ./node_modules/vitest/vitest.mjs run` — **2 test files, 8 passed (0 failed)**
  - `src/test/taxCalculator.test.ts` (4 tests): verified local FY 2026–27 slab logic, marginal relief, non-resident rules, and Old vs New comparison
  - `src/test/App.test.tsx` (4 tests): verified Hero rendering, Practice Area detail sheet opening, Compliance category filtering, Client Workspace checklist toggle & consultation validation, and Global Search filtering
- **Production Build:** `node ./node_modules/vite/bin/vite.js build` — **Passed in 14.34s**
  - Output chunks: `dist/index.html` (1.78 kB), `dist/assets/index-*.css` (40.88 kB), `dist/assets/icons-*.js` (21.28 kB), `dist/assets/motion-*.js` (167.96 kB), `dist/assets/charts-*.js` (387.88 kB), `dist/assets/index-*.js` (412.07 kB)

## 3. Live Local Full-Stack HTTP Smoke Verification

- **Servers:** FastAPI (`uvicorn app.main:app --host 127.0.0.1 --port 8000`) + Vite (`vite --host 127.0.0.1 --port 5173`)
- **Verified via Vite `/api` proxy (`http://127.0.0.1:5173`):**
  - `GET /` -> `200 OK`
  - `GET /api/health` -> `200 OK`
  - `GET /api/practice-areas` -> `200 OK` (4 records)
  - `GET /api/compliance?category=GST` -> `200 OK`
  - `GET /api/partners` -> `200 OK` (3 records)
  - `GET /api/insights` -> `200 OK` (5 records)
  - `POST /api/tax/estimate` -> `200 OK`
  - `GET /api/workspace/overview` & `PATCH /api/workspace/tasks/doc-bank-stmt` -> `200 OK`
  - `POST /api/consultations` -> `200 OK` (`demo_mode: true`)
  - `GET http://127.0.0.1:8000/docs` -> `200 OK`

## 4. Pending External Verifications

1. **Interactive Chrome Browser QA:** Blocked because Chrome remote debugging (`DevToolsActivePort`) is not active on the host machine. Once enabled in Chrome (`chrome://inspect/#remote-debugging`), responsive visual checks (Desktop 1440px, Tablet 768px, Mobile 390px) and live console inspection can run immediately against `http://127.0.0.1:5173`.
2. **Cloud Deployment (GitHub, Render, Vercel):** `gh`, `vercel`, and `render` CLIs / remote repository credentials are not configured in this local environment. Once a GitHub remote URL is provided or accounts are connected, push `main` and `feature/demo-build` and follow `DEPLOYMENT_GUIDE.md`.
