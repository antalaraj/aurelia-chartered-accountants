from functools import lru_cache
import os
from typing import List, Optional
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    app_name: str = "Aurelia & Co. — Chartered Accountants API"
    app_version: str = "1.0.0"
    environment: Optional[str] = None
    frontend_origin: Optional[str] = None
    enable_api_docs: Optional[bool] = None
    rate_limit_requests: int = 120
    rate_limit_window_seconds: int = 60

    # Strict enquiry rate limiting (per warm instance IP bucket under serverless)
    enquiry_rate_limit_requests: int = 5
    enquiry_rate_limit_window_seconds: int = 600
    duplicate_window_seconds: int = 120

    # Configured delivery / storage integrations (environment-only secrets)
    database_url: Optional[str] = None
    resend_api_key: Optional[str] = None
    contact_recipient_email: Optional[str] = None
    contact_from_email: str = "Aurelia & Co. Enquiries <onboarding@resend.dev>"
    crm_webhook_url: Optional[str] = None
    crm_webhook_secret: Optional[str] = None

    # Optional durable file storage for non-serverless deployments
    enable_local_file_storage: bool = False
    submission_store_path: Optional[str] = None

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore",
    )

    @property
    def is_serverless(self) -> bool:
        return bool(os.getenv("VERCEL") or os.getenv("AWS_LAMBDA_FUNCTION_NAME"))

    @property
    def effective_environment(self) -> str:
        if self.environment and self.environment.strip():
            return self.environment.strip().lower()
        vercel_env = os.getenv("VERCEL_ENV", "").strip().lower()
        if vercel_env:
            return vercel_env
        if self.is_serverless:
            return "production"
        return "development"

    @property
    def is_production(self) -> bool:
        return self.effective_environment == "production"

    @property
    def expose_api_docs(self) -> bool:
        if self.enable_api_docs is not None:
            return self.enable_api_docs
        # Intentionally disable Swagger/ReDoc in production unless explicitly enabled
        return not self.is_production

    @property
    def database_configured(self) -> bool:
        return bool(self.database_url and self.database_url.strip())

    @property
    def email_delivery_configured(self) -> bool:
        return bool(self.resend_api_key and self.contact_recipient_email)

    @property
    def crm_delivery_configured(self) -> bool:
        return bool(self.crm_webhook_url)

    @property
    def local_file_storage_configured(self) -> bool:
        return bool(
            self.enable_local_file_storage
            and self.submission_store_path
            and not self.is_serverless
        )

    @property
    def enquiry_delivery_configured(self) -> bool:
        return (
            self.email_delivery_configured
            or self.crm_delivery_configured
            or self.database_configured
            or self.local_file_storage_configured
        )

    @property
    def allowed_origins(self) -> List[str]:
        origins: List[str] = []
        if self.frontend_origin:
            origins.extend(
                origin.strip().rstrip("/")
                for origin in self.frontend_origin.split(",")
                if origin.strip()
            )
        elif not self.is_production:
            origins.extend(["http://localhost:5173", "http://127.0.0.1:5173"])

        for env_key in ("VERCEL_URL", "VERCEL_BRANCH_URL", "VERCEL_PROJECT_PRODUCTION_URL"):
            host = os.getenv(env_key, "").strip()
            if host:
                url = host if host.startswith("http") else f"https://{host}"
                origins.append(url.rstrip("/"))

        if self.is_production:
            origins.append("https://aurelia-chartered-accountants.vercel.app")

        return list(dict.fromkeys(origins)) or ["https://aurelia-chartered-accountants.vercel.app"]


@lru_cache
def get_settings() -> Settings:
    return Settings()
