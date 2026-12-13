"""Source-grounding schema for official scholarship references and evidence."""

from __future__ import annotations

from datetime import datetime

from pydantic import BaseModel, ConfigDict, Field, HttpUrl


class SourceEvidence(BaseModel):
    """Official source reference supporting a scholarship fact or requirement.

    Used to keep scholarship facts source-grounded and distinguish verified
    official references from unverified claims.
    """

    model_config = ConfigDict(from_attributes=True)

    source_url: HttpUrl
    source_title: str | None = Field(default=None, min_length=1)
    evidence_excerpt: str | None = Field(default=None, min_length=1)
    id: str | None = Field(default=None, min_length=1)
    retrieved_at: datetime | None = None
    is_official: bool = True
