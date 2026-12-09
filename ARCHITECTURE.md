# Architecture Overview — Aurelia & Co. Demonstration Platform

## 1. Architectural Principles

This project follows a **clean, lightweight two-tier demonstration architecture** with zero unnecessary infrastructure (no PostgreSQL, SQLAlchemy, Redis, Celery, Docker, or S3):

1. **Feature-Modular Frontend (`frontend/src/features/`)**: Visual presentation components are separated from business logic (`taxCalculator.ts`) and API integration (`services/api.ts`).
2. **Service-Abstracted Backend (`backend/app/services/`)**: Route handlers in `backend/app/api/` delegate all data reads and computations to service modules (`data_store.py`, `compliance_service.py`, `tax_service.py`, `workspace_service.py`, `consultation_service.py`), making future database migration straightforward.
3. **Resilient Demo Fallback**: When the FastAPI backend is offline during static preview or isolated frontend unit testing, `services/api.ts` falls back transparently to typed local demonstration data and local TypeScript tax computations.

## 2. Frontend Architecture

- **Design Tokens (`src/styles/index.css`)**: Alabaster canvas (`#F7F7F5`), pure white surface (`#FFFFFF`), obsidian ink (`#090D16`), champagne bronze accent (`#9E7E43`), emerald status accent (`#10B981`), Instrument Sans display typography, Inter body copy, and Geist Mono technical labels.
- **Motion System**:
  - `motion/react` drives UI transitions (slide-over practice sheets, modals, clip-path headline reveals, active nav indicator) using editorial exponential deceleration `cubic-bezier(0.16, 1, 0.3, 1)`.
  - `gsap` + `ScrollTrigger` drives the desktop pinned Assurance & Advisory Framework section, ledger grid line reveals, and vertical progress rail, reverting cleanly on unmount and degrading to a vertical timeline on mobile via `gsap.matchMedia()`.
- **FY 2026–27 Tax Estimator**: Implemented identically in `frontend/src/features/taxation/taxCalculator.ts` (for instant slider feedback) and `backend/app/services/tax_service.py` (for authoritative API calculation) reflecting Income-tax Act, 2025 & Finance Act, 2026 slabs, ₹75,000 / ₹50,000 standard deductions, Section 87A rebate + marginal relief, surcharge caps (25% New / 37% Old), and 4% Health & Education Cess.

## 3. Backend Architecture

- **Configuration (`app/config.py`)**: `pydantic-settings` reads `FRONTEND_ORIGIN`, `ENVIRONMENT`, and rate-limit settings from environment variables.
- **Middleware (`app/main.py`)**:
  - `CORSMiddleware` restricted to configured `FRONTEND_ORIGIN` values and Vercel deployment origins (excluding `localhost` in production).
  - Sliding-window rate limiter and duplicate-submission SHA-256 fingerprint guard per client IP. Under Vercel Serverless execution, in-memory rate limits apply per warm container instance and are not shared across concurrent instances; pair with edge/WAF controls for multi-instance production enforcement.
  - Swagger/OpenAPI documentation (`/api/docs`) is enabled in local development and disabled by default in production (`ENABLE_API_DOCS=false`).
  - Structured JSON error handlers for `422`, `409`, `429`, `502`, `503`, and `500` responses without exposing internal tracebacks or PII.
- **In-Memory Workspace State**: `workspace_service.py` seeds from `app/data/workspace.json` into memory so checklist toggles update ITR/GST/Audit tracker percentages during a session without claiming persistent database storage.

## 4. Omitted Production Functionality (By Design)

- Persistent database storage (PostgreSQL / migrations)
- Production user authentication, RBAC, and session management
- Encrypted document storage (S3) and virus scanning
- Transactional email / calendar booking integration
