# Aurelia & Co. — Chartered Accountants (Demonstration Platform)

A flagship demonstration web application for **Aurelia & Co. — Chartered Accountants** (Established 2004 · Mumbai, Ahmedabad, Bengaluru), built with a Swiss editorial aesthetic, React 19 + TypeScript + Tailwind CSS 4 frontend, and a lightweight FastAPI + JSON backend.

> **Important Demonstration Notice:**  
> This application is a technical demonstration prototype. All partner profiles, statutory due dates, compliance trackers, sample documents, and tax estimates are illustrative demonstration data only. Do not upload real confidential client documents or rely on sample figures as verified statutory advice.

## Technology Stack

- **Frontend:** React 19, TypeScript (strict), Vite, Tailwind CSS 4, Motion (`motion/react`), GSAP + ScrollTrigger, Lucide React, Recharts, Vitest + React Testing Library.
- **Backend:** Python 3.12+, FastAPI, Pydantic v2, Uvicorn, local JSON demonstration datasets, Pytest.
- **Deployment Targets:** Vercel (Frontend) & Render (Backend), with GitHub source control.

## Repository Structure

```text
.
├── backend/
│   ├── app/
│   │   ├── api/            # FastAPI routers (/api/*)
│   │   ├── data/           # Local JSON demonstration datasets
│   │   ├── schemas/        # Pydantic request & response schemas
│   │   ├── services/       # Service layer (JSON loader, tax engine, workspace demo)
│   │   ├── config.py       # Environment configuration
│   │   └── main.py         # FastAPI app, CORS, rate limiting, error handlers
│   ├── tests/              # Pytest unit & API integration tests
│   ├── requirements.txt
│   └── .env.example
├── frontend/
│   ├── public/             # robots.txt, sitemap.xml
│   ├── src/
│   │   ├── components/     # Wordmark, Header, GlobalSearchModal, Footer, animations
│   │   ├── features/       # Hero, Metrics, Practice Areas, Methodology, Compliance, Tax, Partners, Workspace, Insights
│   │   ├── services/       # Typed API client & demo fallback data
│   │   ├── styles/         # Tailwind CSS 4 + design tokens
│   │   ├── test/           # Vitest setup & tests
│   │   └── types/          # Strict TypeScript interfaces
│   ├── vercel.json
│   └── .env.example
├── render.yaml
├── ARCHITECTURE.md
├── DEPLOYMENT_GUIDE.md
└── TESTING_REPORT.md
```

## Quick Local Run

### 1. Backend (FastAPI)

```bash
cd backend
python -m venv .venv
# Windows PowerShell: .venv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

Swagger API documentation is available at `http://127.0.0.1:8000/docs` and health check at `http://127.0.0.1:8000/api/health`.

### 2. Frontend (React + Vite)

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`. Vite proxies `/api/*` requests to `http://127.0.0.1:8000` automatically when `VITE_API_BASE_URL` is omitted, or uses `VITE_API_BASE_URL` when configured.

## Key API Endpoints

- `GET /api/health`
- `GET /api/practice-areas`
- `GET /api/compliance`
- `GET /api/partners`
- `GET /api/insights`
- `POST /api/tax/estimate`
- `GET /api/workspace/overview`
- `GET /api/workspace/tasks`
- `PATCH /api/workspace/tasks/{task_id}`
- `POST /api/consultations`
