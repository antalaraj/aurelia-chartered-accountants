# Testing Report — Aurelia & Co. Chartered Accountants

## 1. Automated Backend Suite (Pytest)

- **Command:** `.\.venv\Scripts\python.exe -m pytest -v` (in `backend/`)
- **Environment:** Python 3.13.14, FastAPI 0.115.6, Pydantic 2.10.4, Pytest 8.3.4
- **Result:** **18 passed in 0.66s** (0 failed)

### Covered Test Cases
- `tests/test_api.py` (13 tests):
  - `GET /api/health` returns `200 OK` and `enquiryDeliveryConfigured` state
  - `GET /api/firm-config` returns centralized firm identity without unresolved placeholder addresses or emails
  - `GET /api/practice-areas` returns 4 practice verticals
  - `GET /api/compliance?category=GST&sort=asc` filters and sorts compliance items
  - `GET /api/partners` hides unverified partner profiles when `leadershipPublished` is `false`
  - `GET /api/insights?category=Taxation` filters insights
  - `POST /api/tax/estimate` computes FY 2026–27 New vs Old regime totals
  - `GET /api/workspace/overview`, `GET /api/workspace/tasks`, `PATCH /api/workspace/tasks/{task_id}` toggles and restores task state
  - `POST /api/contact` returns `503 delivery_not_configured` when no email/CRM/durable store is configured
  - `POST /api/consultations` returns `503 delivery_not_configured` when unconfigured
  - `POST /api/contact` rejects bot honeypot field (`422`)
  - `POST /api/contact` delivers via mocked Resend email (`200`, `AUR-CNT-*`, zero real emails sent) and rejects duplicates (`409 duplicate_submission`)
  - `POST /api/contact` returns `502 delivery_failed` when external CRM webhook fails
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
  - `src/test/App.test.tsx` (6 tests): verified redesigned Editorial Hero, About Us, Vision/Mission/Values, Industries, hidden unverified partner names, Practice Area slide-over sheet, Compliance filtering, FAQ accordion, honest Contact & Consultation errors when unconfigured, Engagement Readiness Preview checklist, and Global Search
- **Production Build:** `node ./node_modules/vite/bin/vite.js build` — **Passed in ~6s**

## 3. Live Production Deployment Verification (`https://aurelia-chartered-accountants.vercel.app`)

- Verified live routes returning `200 OK`: `/`, `/images/hero-office.jpg`, `/images/about-practice.jpg`, `/api/health`, `/api/practice-areas`, `/api/compliance`, `/api/partners`, `/api/insights`, `/api/firm-config`, and honest `503 delivery_not_configured` on unconfigured `/api/contact`.
