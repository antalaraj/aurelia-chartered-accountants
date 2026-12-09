from functools import lru_cache
import os
from typing import List
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    app_name: str = "Aurelia & Co. — Chartered Accountants API"
    app_version: str = "1.0.0"
    environment: str = "development"
    frontend_origin: str = "http://localhost:5173,http://127.0.0.1:5173"
    rate_limit_requests: int = 120
    rate_limit_window_seconds: int = 60

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore",
    )

    @property
    def allowed_origins(self) -> List[str]:
        origins = [
            origin.strip().rstrip("/")
            for origin in self.frontend_origin.split(",")
            if origin.strip()
        ]
        for env_key in ("VERCEL_URL", "VERCEL_BRANCH_URL", "VERCEL_PROJECT_PRODUCTION_URL"):
            host = os.getenv(env_key, "").strip()
            if host:
                url = host if host.startswith("http") else f"https://{host}"
                origins.append(url.rstrip("/"))
        return list(dict.fromkeys(origins)) or ["http://localhost:5173"]


@lru_cache
def get_settings() -> Settings:
    return Settings()
