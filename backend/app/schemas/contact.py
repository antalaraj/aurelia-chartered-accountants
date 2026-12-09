from typing import Literal, Optional
from pydantic import BaseModel, Field, field_validator


class ContactEnquiryRequest(BaseModel):
    name: str = Field(..., min_length=2, max_length=120)
    organisation: Optional[str] = Field(default=None, max_length=160)
    email: str = Field(..., min_length=5, max_length=160)
    contact_number: str = Field(..., min_length=7, max_length=25)
    service_of_interest: Literal[
        "Audit & Assurance",
        "Direct & Indirect Tax",
        "Transaction & Valuation",
        "Corporate & FEMA",
        "General Practice Enquiry",
    ]
    message: str = Field(..., min_length=10, max_length=1500)

    @field_validator("email")
    @classmethod
    def validate_email(cls, value: str) -> str:
        cleaned = value.strip()
        if "@" not in cleaned or "." not in cleaned.split("@")[-1]:
            raise ValueError("Please enter a valid email address.")
        return cleaned

    @field_validator("name", "message", "contact_number")
    @classmethod
    def validate_non_empty(cls, value: str) -> str:
        cleaned = value.strip()
        if not cleaned:
            raise ValueError("Field cannot be blank.")
        return cleaned


class ContactEnquiryConfirmation(BaseModel):
    reference_id: str
    submitted_at: str
    name: str
    service_of_interest: str
    status: str
    message: str
