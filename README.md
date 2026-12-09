# Aurelia & Co. — Chartered Accountants

Official web application for **Aurelia & Co. — Chartered Accountants** (Established 2004 · Mumbai, Ahmedabad, Bengaluru), covering Statutory & Internal Audit, Direct & Indirect Taxation, Transaction & Valuation Advisory, Corporate & FEMA Compliance, regulatory reference tools, and client enquiry intake.

## Architecture & Technology Stack

- **Frontend (`frontend/`):** React 19, TypeScript (strict), Vite, Tailwind CSS 4, Motion (`motion/react`), GSAP + ScrollTrigger, Lucide React, Recharts, Vitest + React Testing Library.
- **Backend (`backend/`):** Python 3.12+, FastAPI, Pydantic v2, Uvicorn, JSON-backed reference datasets, Pytest.
- **Deployment (`vercel.json`):** Unified Vercel Services configuration serving `frontend/` at `/` and `backend/` (`aurelia-co-api`) at `/api/*`.

## Repository Structure

```text
.
├── backend/
│   ├── app/
│   │   ├── api/            # FastAPI routers (/api/*)
│   │   ├── data/           # Firm config, practice areas, compliance, insights, workflow data
│   │   ├── schemas/        # Pydantic request & response validation schemas
│   │   ├── services/       # Business logic, tax calculation, delivery & rate-limit guards
│   │   ├── config.py       # Environment configuration
│   │   └── main.py         # FastAPI application, CORS, middleware & error handlers
│   ├── tests/              # Pytest unit & API integration tests
│   ├── main.py             # Vercel Services FastAPI entrypoint
│   ├── requirements.txt
│   └── .env.example
├── frontend/
│   ├── public/             # Editorial office photography, robots.txt, sitemap.xml
│   ├── src/
│   │   ├── config/         # Centralized public firm configuration defaults
│   │   ├── components/     # Wordmark, Header, GlobalSearchModal, Footer, animations
│   │   ├── features/       # Hero, About, Values, Approach, Practice Areas, Industries, Framework, Lifecycle, Compliance, Tax Estimator, Leadership, Insights, FAQ, Contact, Engagement Readiness Preview
│   │   ├── services/       # Typed API client
│   │   ├── styles/         # Tailwind CSS 4 & design tokens
│   │   ├── test/           # Vitest setup & test suites
│   │   └── types/          # Strict TypeScript interfaces
│   └── .env.example
├── vercel.json             # Unified Vercel Services configuration
├── ARCHITECTURE.md
├── DEPLOYMENT_GUIDE.md
└── TESTING_REPORT.md
```

## Local Development

### 1. Backend (FastAPI)

```bash
cd backend
python -m venv .venv
# Windows PowerShell: .venv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

Health endpoint: `http://127.0.0.1:8000/api/health` (Swagger UI is enabled in local development at `http://127.0.0.1:8000/api/docs` and disabled by default in production).

### 2. Frontend (React + Vite)

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`. Vite proxies `/api/*` requests to `http://127.0.0.1:8000` automatically when `VITE_API_BASE_URL` is unset.

## API Endpoints

- `GET /api/health`
- `GET /api/firm-config`
- `GET /api/practice-areas`
- `GET /api/compliance`
- `GET /api/partners`
- `GET /api/insights`
- `POST /api/tax/estimate`
- `GET /api/workspace/overview`
- `GET /api/workspace/tasks`
- `PATCH /api/workspace/tasks/{task_id}`
- `GET /api/contact/status`
- `POST /api/contact`
- `POST /api/consultations`

## Technical & Configuration Notes

- **Firm Details & Leadership Verification:** Partner profiles (`backend/app/data/partners.json`) and office street/telephone/email fields (`backend/app/data/firm_config.json`) remain unpublished until verified and explicitly enabled (`leadershipPublished: true` with authorised profile flags).
- **Enquiry Delivery:** `/api/contact` and `/api/consultations` require an active configured destination (`RESEND_API_KEY` + `CONTACT_RECIPIENT_EMAIL`, `CRM_WEBHOOK_URL`, or non-serverless `ENABLE_LOCAL_FILE_STORAGE`) and return `503` otherwise rather than claiming delivery.
- **Engagement Readiness Preview:** The workspace modal is a non-authenticated browser-session checklist preview; it does not accept file uploads or persist client records.
- **Compliance & Tax Reference:** Compliance calendar entries marked `Pending Verification` and FY 2026–27 tax calculations are indicative reference materials; verify prevailing CBIC, CBDT, MCA, and ICAI notifications prior to reliance.
