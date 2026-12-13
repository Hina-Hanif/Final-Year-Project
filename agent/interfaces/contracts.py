"""Core structural contracts for ScholarshipPilot AI agents."""

from __future__ import annotations

from collections.abc import Mapping
from dataclasses import dataclass, field
from enum import Enum
from typing import Any, Protocol, TypeVar, runtime_checkable

OutputT = TypeVar("OutputT")


class AgentName(str, Enum):
    """Canonical FYP identifiers for the six ScholarshipPilot AI agents."""

    PROFILE_AGENT = "ProfileAgent"
    SCHOLARSHIP_RESEARCH_AGENT = "ScholarshipResearchAgent"
    ELIGIBILITY_AGENT = "EligibilityAgent"
    DOCUMENT_AGENT = "DocumentAgent"
    APPLICATION_PLANNER_AGENT = "ApplicationPlannerAgent"
    VERIFICATION_AGENT = "VerificationAgent"


class AgentStatus(str, Enum):
    """Outcome status of an agent execution."""

    SUCCESS = "success"
    FAILED = "failed"


@dataclass(frozen=True)
class AgentContext:
    """Execution context passed alongside an agent's structured input.

    Attributes:
        correlation_id: Optional request or workflow trace identifier.
        require_source_grounding: Signals that scholarship facts and claims
            must be backed by verified sources rather than invented.
        metadata: Additional caller-supplied non-domain execution metadata.
    """

    correlation_id: str | None = None
    require_source_grounding: bool = True
    metadata: Mapping[str, Any] = field(default_factory=dict)


@runtime_checkable
class LLMProvider(Protocol):
    """Provider-agnostic contract for optional LLM-backed structured reasoning.

    Concrete vendor adapters will implement this protocol in a later phase so
    individual agents remain decoupled from any single LLM provider.
    """

    @property
    def provider_name(self) -> str:
        """Name of the underlying LLM provider."""
        ...

    @property
    def model_name(self) -> str:
        """Identifier of the configured model."""
        ...

    def generate_structured(
        self,
        *,
        task_instruction: str,
        payload: Mapping[str, Any],
        output_type: type[OutputT],
    ) -> OutputT:
        """Generate a structured response conforming to ``output_type``."""
        ...
