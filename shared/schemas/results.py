"""Shared input and structured result schemas for EligibilityAgent and VerificationAgent."""

from __future__ import annotations

from pydantic import BaseModel, ConfigDict, Field

from shared.schemas.application import ApplicationTask, ScholarshipApplicationCase
from shared.schemas.document import StudentDocument
from shared.schemas.enums import (
    EligibilityStatus,
    VerificationIssueCategory,
    VerificationStatus,
)
from shared.schemas.evidence import SourceEvidence
from shared.schemas.profile import StudentProfile
from shared.schemas.scholarship import Scholarship, ScholarshipRequirement


class EligibilityInput(BaseModel):
    """Structured input passed to EligibilityAgent."""

    model_config = ConfigDict(from_attributes=True)

    student_profile: StudentProfile
    scholarship: Scholarship
    requirements: list[ScholarshipRequirement] = Field(default_factory=list)


class EligibilityResult(BaseModel):
    """Structured eligibility evaluation output produced by EligibilityAgent."""

    model_config = ConfigDict(from_attributes=True)

    status: EligibilityStatus
    reason: str = Field(..., min_length=1)
    scholarship_id: str | None = Field(default=None, min_length=1)
    matching_requirements: list[str] = Field(default_factory=list)
    failed_requirements: list[str] = Field(default_factory=list)
    missing_information: list[str] = Field(default_factory=list)
    source_evidence: list[SourceEvidence] = Field(default_factory=list)
    confidence: float | None = Field(default=None, ge=0.0, le=1.0)
    uncertainty_notes: list[str] = Field(default_factory=list)


class VerificationInput(BaseModel):
    """Structured input passed to VerificationAgent."""

    model_config = ConfigDict(from_attributes=True)

    application_case: ScholarshipApplicationCase
    student_profile: StudentProfile | None = None
    scholarship: Scholarship | None = None
    requirements: list[ScholarshipRequirement] = Field(default_factory=list)
    documents: list[StudentDocument] = Field(default_factory=list)
    tasks: list[ApplicationTask] = Field(default_factory=list)


class VerificationIssue(BaseModel):
    """A single structured finding identified by VerificationAgent."""

    model_config = ConfigDict(from_attributes=True)

    category: VerificationIssueCategory
    message: str = Field(..., min_length=1)
    is_blocking: bool = True
    field_or_requirement_ref: str | None = Field(default=None, min_length=1)
    source_evidence: list[SourceEvidence] = Field(default_factory=list)


class VerificationResult(BaseModel):
    """Structured pre-submission verification output produced by VerificationAgent."""

    model_config = ConfigDict(from_attributes=True)

    status: VerificationStatus
    case_id: str | None = Field(default=None, min_length=1)
    detected_issues: list[VerificationIssue] = Field(default_factory=list)
    missing_information: list[str] = Field(default_factory=list)
    missing_documents: list[str] = Field(default_factory=list)
    inconsistencies: list[str] = Field(default_factory=list)
    warnings: list[str] = Field(default_factory=list)
    source_evidence: list[SourceEvidence] = Field(default_factory=list)
