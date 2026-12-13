"""Shared student document schema."""

from __future__ import annotations

from pydantic import BaseModel, ConfigDict, Field

from shared.schemas.enums import DocumentVerificationStatus


class StudentDocument(BaseModel):
    """Metadata and extracted-text contract for a student-uploaded document."""

    model_config = ConfigDict(from_attributes=True)

    id: str = Field(..., min_length=1)
    student_id: str = Field(..., min_length=1)
    document_type: str = Field(..., min_length=1)
    file_reference: str = Field(..., min_length=1)
    extracted_text: str | None = None
    verification_status: DocumentVerificationStatus = DocumentVerificationStatus.PENDING
