from collections import defaultdict, deque
import time
from typing import Deque, Dict

from fastapi import FastAPI, Request
from fastapi.exceptions import RequestValidationError
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse

from app.api import (
    compliance,
    consultations,
    contact,
    firm,
    health,
    insights,
    partners,
    practice,
    taxation,
    workspace,
)
from app.config import get_settings
from app.services.delivery_service import (
    DeliveryFailedError,
    DeliveryNotConfiguredError,
    DuplicateSubmissionError,
    EnquiryRateLimitError,
)

settings = get_settings()

app = FastAPI(
    title=settings.app_name,
    version=settings.app_version,
    description="API service for Aurelia & Co. — Chartered Accountants.",
    docs_url="/api/docs" if settings.expose_api_docs else None,
    redoc_url="/api/redoc" if settings.expose_api_docs else None,
    openapi_url="/api/openapi.json" if settings.expose_api_docs else None,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.allowed_origins,
    allow_credentials=False,
    allow_methods=["GET", "POST", "PATCH", "OPTIONS"],
    allow_headers=["Content-Type", "Accept"],
)

_request_log: Dict[str, Deque[float]] = defaultdict(deque)


@app.middleware("http")
async def rate_limit_middleware(request: Request, call_next):
    # Note: In-memory sliding-window throttling protects individual warm instances.
    # Under multi-instance serverless execution, pair with edge/WAF rate limiting.
    if request.url.path in ("/api/health", "/api/docs", "/api/openapi.json"):
        return await call_next(request)

    client_ip = request.client.host if request.client else "unknown"
    now = time.monotonic()
    window = settings.rate_limit_window_seconds
    limit = settings.rate_limit_requests

    bucket = _request_log[client_ip]
    while bucket and (now - bucket[0]) > window:
        bucket.popleft()

    if len(bucket) >= limit:
        return JSONResponse(
            status_code=429,
            content={
                "status": "error",
                "error": {
                    "code": "rate_limit_exceeded",
                    "message": "Too many requests in the current window. Please retry shortly.",
                },
            },
        )

    bucket.append(now)
    return await call_next(request)


def _error_response(status_code: int, code: str, message: str) -> JSONResponse:
    return JSONResponse(
        status_code=status_code,
        content={
            "status": "error",
            "error": {"code": code, "message": message},
        },
    )


@app.exception_handler(DeliveryNotConfiguredError)
async def delivery_not_configured_handler(_request: Request, exc: DeliveryNotConfiguredError):
    return _error_response(503, "delivery_not_configured", str(exc))


@app.exception_handler(DeliveryFailedError)
async def delivery_failed_handler(_request: Request, exc: DeliveryFailedError):
    return _error_response(502, "delivery_failed", str(exc))


@app.exception_handler(DuplicateSubmissionError)
async def duplicate_submission_handler(_request: Request, exc: DuplicateSubmissionError):
    return _error_response(409, "duplicate_submission", str(exc))


@app.exception_handler(EnquiryRateLimitError)
async def enquiry_rate_limit_handler(_request: Request, exc: EnquiryRateLimitError):
    return _error_response(429, "enquiry_rate_limit_exceeded", str(exc))


@app.exception_handler(RequestValidationError)
async def validation_exception_handler(_request: Request, exc: RequestValidationError):
    return JSONResponse(
        status_code=422,
        content={
            "status": "error",
            "error": {
                "code": "validation_error",
                "message": "Please review the highlighted input fields.",
                "details": [
                    {
                        "field": ".".join(str(loc) for loc in err["loc"]),
                        "message": err["msg"],
                    }
                    for err in exc.errors()
                ],
            },
        },
    )


@app.exception_handler(Exception)
async def generic_exception_handler(_request: Request, _exc: Exception):
    return _error_response(
        500,
        "internal_error",
        "An unexpected error occurred while processing the request.",
    )


app.include_router(health.router, prefix="/api")
app.include_router(firm.router, prefix="/api")
app.include_router(practice.router, prefix="/api")
app.include_router(compliance.router, prefix="/api")
app.include_router(partners.router, prefix="/api")
app.include_router(insights.router, prefix="/api")
app.include_router(taxation.router, prefix="/api")
app.include_router(workspace.router, prefix="/api")
app.include_router(consultations.router, prefix="/api")
app.include_router(contact.router, prefix="/api")


@app.get("/")
def root():
    return {
        "status": "ok",
        "service": settings.app_name,
        "health": "/api/health",
    }
