from datetime import date
from typing import Literal, Optional
from pydantic import BaseModel, Field, field_validator


class ConsultationRequest(BaseModel):
    full_name: str = Field(..., min_length=2, max_length=120)
    organization: Optional[str] = Field(default=None, max_length=140)
    email: str = Field(..., min_length=5, max_length=160)
    consultation_type: Literal[
        "Audit & Assurance Briefing",
        "Direct Tax & FY 2026–27 Planning",
        "GST Advisory & Reconciliation",
        "Transaction & Valuation Scoping",
        "Corporate & FEMA Compliance",
    ]
    preferred_date: date
    preferred_time: Literal[
        "10:30 IST",
        "12:00 IST",
        "15:00 IST",
        "17:00 IST",
    ]
    office_preference: Literal["Mumbai", "Ahmedabad", "Bengaluru", "Virtual Briefing"] = "Virtual Briefing"
    notes: Optional[str] = Field(default=None, max_length=600)
    website: Optional[str] = Field(default=None, max_length=200, description="Bot honeypot field")

    @field_validator("email")
    @classmethod
    def validate_email_format(cls, value: str) -> str:
        cleaned = value.strip()
        if "@" not in cleaned or "." not in cleaned.split("@")[-1]:
            raise ValueError("Please enter a valid email address.")
        return cleaned

    @field_validator("full_name")
    @classmethod
    def validate_non_blank_name(cls, value: str) -> str:
        cleaned = value.strip()
        if len(cleaned) < 2:
            raise ValueError("Full name must contain at least 2 characters.")
        return cleaned

    @field_validator("website")
    @classmethod
    def validate_honeypot(cls, value: Optional[str]) -> Optional[str]:
        if value and value.strip():
            raise ValueError("Automated submission rejected.")
        return None


class ConsultationConfirmation(BaseModel):
    reference_id: str
    submitted_at: str
    consultation_type: str
    preferred_date: str
    preferred_time: str
    office_preference: str
    status: Literal["delivered", "stored"]
    delivery_channel: str
    message: str
    disclaimer: str
