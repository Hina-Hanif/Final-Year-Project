"""Shared application case and application task schemas."""

from __future__ import annotations

from datetime import datetime
from typing import Annotated

from pydantic import BaseModel, ConfigDict, Field

from shared.schemas.enums import ApplicationCaseStatus, TaskPriority, TaskStatus

NonEmptyId = Annotated[str, Field(min_length=1)]


class ScholarshipApplicationCase(BaseModel):
    """Central workflow record created when a student selects a scholarship."""

    model_config = ConfigDict(from_attributes=True)

    id: NonEmptyId
    student_id: NonEmptyId
    scholarship_id: NonEmptyId
    created_at: datetime
    status: ApplicationCaseStatus = ApplicationCaseStatus.DRAFT
    readiness_score: float | None = Field(default=None, ge=0.0, le=100.0)


class ApplicationTask(BaseModel):
    """An ordered preparation task linked to a ScholarshipApplicationCase."""

    model_config = ConfigDict(from_attributes=True)

    id: NonEmptyId
    case_id: NonEmptyId
    title: str = Field(..., min_length=1)
    description: str | None = None
    priority: TaskPriority = TaskPriority.MEDIUM
    status: TaskStatus = TaskStatus.PENDING
    dependency_ids: list[NonEmptyId] = Field(default_factory=list)
