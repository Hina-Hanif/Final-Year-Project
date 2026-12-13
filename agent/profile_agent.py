"""ProfileAgent foundation implementing the BaseAgent contract."""

from __future__ import annotations

from collections.abc import Mapping
from typing import Any

from pydantic import ValidationError

from agent.interfaces import (
    AgentContext,
    AgentErrorCode,
    AgentInputError,
    AgentName,
    BaseAgent,
)
from shared.schemas import ProfileInput, StudentProfile

_REQUIRED_PROFILE_FIELDS: tuple[str, ...] = (
    "degree",
    "program",
    "field_of_study",
)

_TRACKED_OPTIONAL_FIELDS: tuple[str, ...] = (
    "semester",
    "cgpa",
    "university",
    "nationality",
    "domicile",
    "location",
    "financial_info",
    "target_scholarship_field",
    "preferences",
)


def _is_missing_value(value: Any) -> bool:
    """Return True when a value is absent or empty without altering valid data."""
    if value is None:
        return True
    if isinstance(value, str):
        return value.strip() == ""
    if isinstance(value, Mapping):
        return len(value) == 0
    return False


class ProfileAgent(BaseAgent[ProfileInput, StudentProfile]):
    """Foundation for the ScholarshipPilot AI ProfileAgent.

    Follows the canonical contract:
        ProfileInput -> ProfileAgent -> StudentProfile

    This Phase 1 foundation establishes the execution lifecycle, required-field
    checks, missing-field reporting, and normalization hook without LLM calls,
    database access, or scholarship eligibility logic.
    """

    @property
    def name(self) -> AgentName:
        return AgentName.PROFILE_AGENT

    @property
    def input_type(self) -> type[ProfileInput]:
        return ProfileInput

    @property
    def output_type(self) -> type[StudentProfile]:
        return StudentProfile

    def validate_input(self, agent_input: ProfileInput, context: AgentContext) -> None:
        """Validate input type and confirm required core profile fields are present."""
        super().validate_input(agent_input, context)

        missing_required = [
            field_name
            for field_name in _REQUIRED_PROFILE_FIELDS
            if _is_missing_value(getattr(agent_input, field_name))
        ]
        if missing_required:
            raise AgentInputError(
                agent_name=self.name,
                code=AgentErrorCode.MISSING_REQUIRED_DATA,
                message=(
                    f"{self.name.value} requires non-empty values for: "
                    f"{', '.join(missing_required)}."
                ),
                details={"missing_required_fields": missing_required},
            )

    def _normalize_input(self, agent_input: ProfileInput) -> dict[str, Any]:
        """Hook for future profile normalization.

        In this foundation step, provided non-empty values are preserved
        verbatim; only empty/whitespace-only strings are treated as ``None``
        so missing values are never fabricated.
        """
        raw_data = agent_input.model_dump()
        normalized: dict[str, Any] = {}

        for field_name, value in raw_data.items():
            if isinstance(value, str) and value.strip() == "":
                normalized[field_name] = None
            else:
                normalized[field_name] = value

        return normalized

    def _identify_missing_fields(self, profile_data: Mapping[str, Any]) -> list[str]:
        """Identify optional profile attributes that are missing or empty."""
        return [
            field_name
            for field_name in _TRACKED_OPTIONAL_FIELDS
            if _is_missing_value(profile_data.get(field_name))
        ]

    def process(self, agent_input: ProfileInput, context: AgentContext) -> StudentProfile:
        """Convert validated ``ProfileInput`` into a structured ``StudentProfile``."""
        normalized_data = self._normalize_input(agent_input)
        missing_fields = self._identify_missing_fields(normalized_data)

        try:
            return StudentProfile(
                **normalized_data,
                missing_fields=missing_fields,
            )
        except ValidationError as exc:
            raise AgentInputError(
                agent_name=self.name,
                code=AgentErrorCode.VALIDATION_ERROR,
                message=f"{self.name.value} received invalid profile field values.",
                details={"validation_errors": exc.errors(include_url=False)},
            ) from exc
