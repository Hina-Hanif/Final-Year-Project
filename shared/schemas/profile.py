"""Student profile schemas for ProfileAgent input and normalized output."""

from __future__ import annotations

from typing import Any

from pydantic import BaseModel, ConfigDict, Field


class ProfileInput(BaseModel):
    """Raw student profile input passed into ProfileAgent for validation and normalization."""

    model_config = ConfigDict(from_attributes=True)

    student_id: str | None = Field(default=None, min_length=1)
    degree: str | None = None
    program: str | None = None
    semester: int | None = None
    cgpa: float | None = None
    field_of_study: str | None = None
    university: str | None = None
    nationality: str | None = None
    domicile: str | None = None
    location: str | None = None
    financial_info: dict[str, Any] | None = None
    target_scholarship_field: str | None = None
    preferences: dict[str, Any] | None = None


class StudentProfile(BaseModel):
    """Normalized student profile produced by ProfileAgent and shared across the system.

    Optional fields remain ``None`` when unknown, and ``missing_fields`` records
    missing profile attributes explicitly instead of fabricating values.
    """

    model_config = ConfigDict(from_attributes=True)

    # Required core academic identity
    degree: str = Field(..., min_length=1)
    program: str = Field(..., min_length=1)
    field_of_study: str = Field(..., min_length=1)

    # Optional identifiers and profile details
    id: str | None = Field(default=None, min_length=1)
    student_id: str | None = Field(default=None, min_length=1)
    semester: int | None = Field(default=None, ge=1)
    cgpa: float | None = Field(default=None, ge=0.0, le=4.0)
    university: str | None = Field(default=None, min_length=1)
    nationality: str | None = Field(default=None, min_length=1)
    domicile: str | None = Field(default=None, min_length=1)
    location: str | None = Field(default=None, min_length=1)
    financial_info: dict[str, Any] | None = None
    target_scholarship_field: str | None = Field(default=None, min_length=1)
    preferences: dict[str, Any] | None = None
    missing_fields: list[str] = Field(default_factory=list)
