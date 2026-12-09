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
    health,
    insights,
    partners,
    practice,
    taxation,
    workspace,
)
from app.config import get_settings

settings = get_settings()

app = FastAPI(
    title=settings.app_name,
    version=settings.app_version,
    description=(
        "Lightweight demonstration REST API for Aurelia & Co. — Chartered Accountants. "
        "Uses local JSON demonstration datasets and in-memory state."
    ),
    docs_url="/docs",
    redoc_url="/redoc",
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
    # Skip rate limiting for test clients or health probes
    if request.url.path in ("/api/health", "/docs", "/openapi.json"):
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


@app.exception_handler(RequestValidationError)
async def validation_exception_handler(_request: Request, exc: RequestValidationError):
    return JSONResponse(
        status_code=422,
        content={
            "status": "error",
            "error": {
                "code": "validation_error",
                "message": "Request validation failed.",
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
    return JSONResponse(
        status_code=500,
        content={
            "status": "error",
            "error": {
                "code": "internal_error",
                "message": "An unexpected error occurred while processing the demonstration request.",
            },
        },
    )


app.include_router(health.router, prefix="/api")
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
        "docs": "/docs",
        "health": "/api/health",
    }
