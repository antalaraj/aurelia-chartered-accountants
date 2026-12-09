# Testing Report — Aurelia & Co. Chartered Accountants

## 1. Automated Backend Suite (Pytest)

- **Command:** `.\.venv\Scripts\python.exe -m pytest -v` (in `backend/`)
- **Environment:** Python 3.13.14, FastAPI 0.115.6, Pydantic 2.10.4, Pytest 8.3.4
- **Result:** **20 passed in 0.82s** (0 failed, 1 warning)

### Covered Test Cases
- `tests/test_api.py` (15 tests):
  - `GET /api/health` returns `200 OK`, `effective_environment`, `enquiryDeliveryConfigured`, `rateLimitingScope`, and `apiDocsExposed`
  - `GET /api/firm-config` returns centralized firm identity without unresolved placeholder addresses or emails
  - `GET /api/practice-areas` returns 4 practice verticals
  - `GET /api/compliance?category=GST&sort=asc` filters and sorts compliance items
  - `GET /api/partners` hides unverified/unauthorised profiles when `leadershipPublished` is `false`
  - `GET /api/insights?category=Taxation` filters insights
  - `POST /api/tax/estimate` computes FY 2026–27 New vs Old regime totals
  - `GET /api/workspace/overview`, `GET /api/workspace/tasks`, `PATCH /api/workspace/tasks/{task_id}` toggles and restores task state
  - `POST /api/contact` returns `503 delivery_not_configured` when no email/CRM/durable store is configured
  - `POST /api/consultations` returns `503 delivery_not_configured` when unconfigured
  - `POST /api/contact` rejects bot honeypot field (`422`)
  - `POST /api/contact` delivers via mocked `httpx.post` Resend mock (`200`, `AUR-CNT-*`; no real emails sent) and rejects duplicates (`409 duplicate_submission`)
  - `POST /api/contact` returns `502 delivery_failed` when mocked CRM webhook fails
  - `POST /api/contact` with `ENABLE_LOCAL_FILE_STORAGE=true` persists to `SUBMISSION_STORE_PATH`, returns `status: "stored"`, and explicitly avoids email delivery claims
  - Production settings (`VERCEL=1`, `VERCEL_ENV=production`) disable `/api/docs` exposure (`expose_api_docs: False`) and exclude `localhost` from CORS `allowed_origins`
- `tests/test_tax_service.py` (5 tests):
  - Resident salaried ₹12,75,000 yields `₹0` tax under New Regime (`₹75,000` std. deduction + `₹60,000` Sec 87A rebate)
  - Marginal relief just above `₹12,00,000` taxable income caps base tax to excess income
  - Non-resident taxpayer receives no Section 87A rebate
  - Resident super-senior (80+) exemption up to `₹5,00,000` under Old Regime
  - New Regime surcharge capped at `25%` vs Old Regime `37%` above `₹5 Cr`

## 2. Automated Frontend Checks (TypeScript, ESLint, Vitest & Vite Build)

- **TypeScript Strict Check (`tsc -b`):** **Passed (0 errors)**
- **ESLint (`eslint .`):** **Passed (0 errors, 0 warnings)**
- **Vitest Suite (`vitest.mjs run`):** **2 test files, 10 passed (0 failed)** in 38.78s
  - `src/test/taxCalculator.test.ts` (4 tests): verified local FY 2026–27 slab logic, marginal relief, non-resident rules, and Old vs New comparison
  - `src/test/App.test.tsx` (6 tests): verified custom SVG compositions, hidden unverified partner names and unconfirmed office cities (`Mumbai, Maharashtra`), interactive Values switcher (`Technical Competence`), `About Aurelia & Co.` heading, Practice Area slide-over sheet, Compliance filtering, FAQ accordion, honest Contact & Consultation errors when unavailable, Engagement Readiness Preview checklist, and Global Search
- **Production Build (`vite.js build`):** **Passed in 17.73s**
  - Output: `dist/index.html` (2.08 kB), `dist/assets/index-COtH-wos.css` (49.56 kB), `dist/assets/icons-B3lU07Nk.js` (12.98 kB), `dist/assets/motion-BSNCze2e.js` (254.32 kB), `dist/assets/charts-Dvgwrpmy.js` (387.88 kB), `dist/assets/index-Cw70B_hz.js` (435.21 kB)

### Content & Authenticity Verification Summary
- Placeholder copy / fake testimonials: None present (verified across JSON datasets & UI components)
- Unverified partner profiles / unconfirmed office cities / establishment year claims: Withheld / gated (`leadershipPublished: false`, `officesConfirmed: false`, `establishedYearConfirmed: false`)
- Regulatory & Tax references: **Income-tax Act, 2025** Sec. 202 / Sec. 156 (mapped from 87A) & Finance Act, 2026 disclaimers verified; all sample compliance due dates flagged `Pending Verification`
- Honest contact & consultation submission states: Confirmed via unit/integration tests (`503 delivery_not_configured` prevents false success)

## 3. Unverified / Pending External Checks

- **Interactive Chrome Browser QA:** Not completed (`DevToolsActivePort` unavailable on host Chrome).
- **Live Transactional Email / CRM Delivery:** Not tested against a live provider (`RESEND_API_KEY` / `CRM_WEBHOOK_URL` not configured in production; tested via unit-test mocks only).
- **Independent Statutory Verification:** Compliance calendar entries marked `Pending Verification` and FY 2026–27 tax calculator outputs have not been signed off by a qualified Chartered Accountant.
- **Latest Production Redeploy Verification:** Recorded after GitHub push in final verification output.
