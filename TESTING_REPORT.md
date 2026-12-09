# Testing Report — Aurelia & Co. Chartered Accountants

## 1. Automated Backend Suite (Pytest)

- **Command:** `.\.venv\Scripts\python.exe -m pytest -v` (in `backend/`)
- **Environment:** Python 3.13.14, FastAPI 0.115.6, Pydantic 2.10.4, Pytest 8.3.4
- **Result:** **21 passed in 1.44s** (0 failed, 1 AnyIO deprecation warning)

### Covered Test Cases
- `tests/test_api.py` (16 tests):
  - `GET /api/health` returns `200 OK`, `databaseConfigured`, `databaseConnected`, `enquiryDeliveryConfigured`, `rateLimitingScope`, and `apiDocsExposed`
  - `GET /api/firm-config` returns centralized firm identity without unverified public claims
  - `GET /api/practice-areas` returns 4 practice verticals
  - `GET /api/compliance`: default `confirmed` scope returns `[]` (`confirmedTotal: 0`, `provisionalTotal: 8`), excluding unverified deadlines; `scope=provisional&category=GST` returns 2 provisional GST entries marked unverified
  - `GET /api/partners` hides profiles when `leadershipPublished` is `false` (`partners.json` cleared to `[]`)
  - `GET /api/insights?category=Taxation` returns the unattributed taxation reference note
  - `POST /api/tax/estimate` computes FY 2026–27 New vs Old regime totals with conditional comparison wording
  - `GET /api/workspace/overview`, `GET /api/workspace/tasks`, `PATCH /api/workspace/tasks/{task_id}` toggles and restores task state
  - `POST /api/contact` returns `503 delivery_not_configured` when no email/CRM/durable store is configured
  - `POST /api/consultations` returns `503 delivery_not_configured` when unconfigured
  - `POST /api/contact` rejects bot honeypot field (`422`)
  - `POST /api/contact` delivers via mocked `httpx.post` Resend mock (`200`, `AUR-CNT-*`; no real emails sent) and rejects duplicates (`409 duplicate_submission`)
  - `POST /api/contact` returns `502 delivery_failed` when mocked CRM webhook fails
  - `POST /api/contact` with `ENABLE_LOCAL_FILE_STORAGE=true` persists to `SUBMISSION_STORE_PATH`, returns `status: "stored"`, and explicitly avoids email delivery claims
  - `POST /api/contact` with `DATABASE_URL` configured stores to Neon PostgreSQL (`delivery_channel: "neon_postgres"`, `status: "stored"`) without claiming email delivery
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
- **Vitest Suite (`vitest.mjs run`):** **2 test files, 10 passed (0 failed)** in 55.58s
  - `src/test/taxCalculator.test.ts` (4 tests): verified local FY 2026–27 slab logic, marginal relief, non-resident rules, and Old vs New comparison
  - `src/test/App.test.tsx` (6 tests): verified custom SVG compositions, hidden unverified partner names and unconfirmed office cities, interactive Values switcher (`Professional Competence`), `About Aurelia & Co.` heading, Practice Area slide-over sheet, Confirmed Compliance Calendar empty state + Provisional Schedule filtering, FAQ accordion, honest Contact & Consultation unavailability alerts without claiming delivery, Engagement Readiness Preview checklist, and Global Search (`Corporate Compliance & FEMA`)
- **Production Build (`vite.js build`):** **Passed in 20.88s**
  - Output: `dist/index.html` (2.04 kB), `dist/assets/index-C8JB347A.css` (50.12 kB), `dist/assets/icons-B3lU07Nk.js` (12.98 kB), `dist/assets/motion-BSNCze2e.js` (254.32 kB), `dist/assets/charts-Dvgwrpmy.js` (387.88 kB), `dist/assets/index-CJXCnKjy.js` (447.50 kB)

### Content & Authenticity Verification Summary
- Sample partner names (`partners.json`, article authors, search/structured data): Removed completely (`partners.json = []`, `leadershipPublished: false`)
- AI clichés & vague labels (`India Practice Desk`, buzzword triads, internal `"Verify CBIC..."` notes): Removed across source code and datasets (verified via repo-wide regex scan)
- Compliance calendar separation: Confirmed public view excludes all unverified deadlines (`confirmedTotal: 0`); Provisional tab marks all 8 recurring rules as unverified
- Tax estimator conditional framing: Conditional result wording + explicit `"Calculation assumptions and exclusions"` panel verified
- Honest contact & consultation submission states: Confirmed via unit/integration tests (`503 delivery_not_configured`)

## 3. Unverified / Pending External Checks

- **Interactive Chrome Browser QA:** Not completed (`DevToolsActivePort` unavailable on host Chrome).
- **Live Transactional Email / CRM Delivery:** Not tested against a live provider (`RESEND_API_KEY` / `CRM_WEBHOOK_URL` not configured in production; tested via unit-test mocks only).
- **Independent Statutory Verification:** Confirmed calendar contains 0 entries until a qualified CA verifies dates and records `lastVerifiedDate` and `officialSourceUrl`. FY 2026–27 tax computation rules have not been signed off by a practising Chartered Accountant.
- **Technical Notes Formal Sign-Off:** All 4 remaining reference notes in `insights.json` remain flagged `Pending CA review` until authorised partner attribution and review dates are supplied.
