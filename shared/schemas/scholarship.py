"""Shared international scholarship and requirement schemas."""

from __future__ import annotations

from datetime import date

from pydantic import BaseModel, ConfigDict, Field

from shared.schemas.evidence import SourceEvidence


class ScholarshipRequirement(BaseModel):
    """A single source-backed requirement belonging to an international scholarship."""

    model_config = ConfigDict(from_attributes=True)

    id: str = Field(..., min_length=1)
    scholarship_id: str = Field(..., min_length=1)
    name: str = Field(..., min_length=1)
    description: str = Field(..., min_length=1)
    mandatory: bool
    evidence_needed: str | None = Field(default=None, min_length=1)
    source_evidence: list[SourceEvidence] = Field(default_factory=list)


class Scholarship(BaseModel):
    """Structured international scholarship record anchored to an official source."""

    model_config = ConfigDict(from_attributes=True)

    id: str = Field(..., min_length=1)
    name: str = Field(..., min_length=1)
    provider: str = Field(..., min_length=1)
    description: str = Field(..., min_length=1)
    official_source: SourceEvidence
    deadline: date | None = None
    requirements: list[ScholarshipRequirement] = Field(default_factory=list)
