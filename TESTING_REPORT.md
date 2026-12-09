# Testing Report — Aurelia & Co. Chartered Accountants

## 1. Automated Backend Suite (Pytest)

- **Command:** `.\.venv\Scripts\python.exe -m pytest -v` (in `backend/`)
- **Environment:** Python 3.13.14, FastAPI 0.115.6, Pydantic 2.10.4, Pytest 8.3.4
- **Result:** **14 passed in 0.52s** (0 failed)

### Covered Test Cases
- `tests/test_api.py` (9 tests):
  - `GET /api/health` returns `200 OK`
  - `GET /api/practice-areas` returns 4 practice verticals
  - `GET /api/compliance?category=GST&sort=asc` filters and sorts compliance items
  - `GET /api/partners` returns 3 partner profiles
  - `GET /api/insights?category=Taxation` filters insights
  - `POST /api/tax/estimate` computes FY 2026–27 New vs Old regime totals
  - `GET /api/workspace/overview`, `GET /api/workspace/tasks`, `PATCH /api/workspace/tasks/{task_id}` toggles and restores task state
  - `POST /api/consultations` validates invalid input (`422`) and records valid consultation requests (`200`, `AUR-INQ-*`)
  - `POST /api/contact` validates enquiry inputs (`422`) and accepts valid contact enquiries (`200`, `AUR-CNT-*`)
- `tests/test_tax_service.py` (5 tests):
  - Resident salaried ₹12,75,000 yields `₹0` tax under New Regime (`₹75,000` std. deduction + `₹60,000` Sec 87A rebate)
  - Marginal relief just above `₹12,00,000` taxable income caps base tax to excess income
  - Non-resident taxpayer receives no Section 87A rebate
  - Resident super-senior (80+) exemption up to `₹5,00,000` under Old Regime
  - New Regime surcharge capped at `25%` vs Old Regime `37%` above `₹5 Cr`

## 2. Automated Frontend Suite (TypeScript + Vitest + Vite Build)

- **TypeScript Strict Check:** `node ./node_modules/typescript/bin/tsc -b` — **Passed (0 errors)**
- **Vitest Suite:** `node ./node_modules/vitest/vitest.mjs run` — **2 test files, 10 passed (0 failed)**
  - `src/test/taxCalculator.test.ts` (4 tests): verified local FY 2026–27 slab logic, marginal relief, non-resident rules, and Old vs New comparison
  - `src/test/App.test.tsx` (6 tests): verified redesigned Editorial Hero, About Us, Vision/Mission/Values, Industries, Practice Area slide-over sheet, Compliance category filtering, FAQ accordion accessibility, Contact form error honesty when backend is offline, Client Workspace checklist & consultation validation, and Global Search filtering
- **Production Build:** `node ./node_modules/vite/bin/vite.js build` — **Passed in 11.89s**
  - Output chunks: `dist/index.html` (1.79 kB), `dist/assets/index-*.css` (41.26 kB), `dist/assets/icons-*.js` (12.69 kB), `dist/assets/motion-*.js` (254.32 kB), `dist/assets/index-*.js` (360.43 kB), `dist/assets/charts-*.js` (387.88 kB)

## 3. Live Local Full-Stack HTTP Smoke Verification

- **Servers:** FastAPI (`uvicorn app.main:app --host 127.0.0.1 --port 8000`) + Vite (`vite --host 127.0.0.1 --port 5173`)
- **Verified via Vite `/api` proxy (`http://127.0.0.1:5173`):**
  - `GET /` -> `200 OK`
  - `GET /images/hero-office.jpg` -> `200 OK`
  - `GET /images/about-practice.jpg` -> `200 OK`
  - `GET /api/insights` -> `200 OK` (6 records across all 6 insight categories)
  - `POST /api/contact` -> `200 OK` (`AUR-CNT-*`, `status: accepted`)
  - `POST /api/tax/estimate` -> `200 OK`

## 4. Pending External Verifications

1. **Interactive Chrome Browser QA:** Pending active Chrome remote debugging (`DevToolsActivePort` not present on host).
2. **Cloud Deployment (GitHub, Render, Vercel):** Pending GitHub remote URL and hosting account connection per `DEPLOYMENT_GUIDE.md`.
