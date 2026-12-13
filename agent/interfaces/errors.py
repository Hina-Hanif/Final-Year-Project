"""Standardized error types and error details for ScholarshipPilot AI agents."""

from __future__ import annotations

from collections.abc import Mapping
from dataclasses import dataclass, field
from enum import Enum
from typing import Any

from agent.interfaces.contracts import AgentName


class AgentErrorCode(str, Enum):
    """Machine-readable error categories for agent execution failures."""

    VALIDATION_ERROR = "validation_error"
    MISSING_REQUIRED_DATA = "missing_required_data"
    GROUNDING_REQUIRED = "grounding_required"
    PROVIDER_ERROR = "provider_error"
    OUTPUT_CONTRACT_ERROR = "output_contract_error"
    PROCESSING_ERROR = "processing_error"


@dataclass(frozen=True)
class AgentErrorDetail:
    """Structured error payload returned when an agent execution fails."""

    code: AgentErrorCode
    message: str
    agent_name: AgentName
    retryable: bool = False
    details: Mapping[str, Any] = field(default_factory=dict)


class AgentError(Exception):
    """Base exception carrying a structured ``AgentErrorDetail``."""

    def __init__(
        self,
        *,
        code: AgentErrorCode,
        message: str,
        agent_name: AgentName,
        retryable: bool = False,
        details: Mapping[str, Any] | None = None,
    ) -> None:
        self.detail = AgentErrorDetail(
            code=code,
            message=message,
            agent_name=agent_name,
            retryable=retryable,
            details=details if details is not None else {},
        )
        super().__init__(message)


class AgentInputError(AgentError):
    """Raised when an agent receives invalid or incomplete input."""

    def __init__(
        self,
        *,
        message: str,
        agent_name: AgentName,
        code: AgentErrorCode = AgentErrorCode.VALIDATION_ERROR,
        details: Mapping[str, Any] | None = None,
    ) -> None:
        super().__init__(
            code=code,
            message=message,
            agent_name=agent_name,
            retryable=False,
            details=details,
        )


class AgentGroundingError(AgentError):
    """Raised when required source-grounded scholarship evidence is unavailable."""

    def __init__(
        self,
        *,
        message: str,
        agent_name: AgentName,
        details: Mapping[str, Any] | None = None,
    ) -> None:
        super().__init__(
            code=AgentErrorCode.GROUNDING_REQUIRED,
            message=message,
            agent_name=agent_name,
            retryable=False,
            details=details,
        )


class AgentProcessingError(AgentError):
    """Raised when an agent fails while processing valid input."""

    def __init__(
        self,
        *,
        message: str,
        agent_name: AgentName,
        code: AgentErrorCode = AgentErrorCode.PROCESSING_ERROR,
        retryable: bool = False,
        details: Mapping[str, Any] | None = None,
    ) -> None:
        super().__init__(
            code=code,
            message=message,
            agent_name=agent_name,
            retryable=retryable,
            details=details,
        )


class AgentOutputError(AgentError):
    """Raised when an agent output violates its declared output contract."""

    def __init__(
        self,
        *,
        message: str,
        agent_name: AgentName,
        details: Mapping[str, Any] | None = None,
    ) -> None:
        super().__init__(
            code=AgentErrorCode.OUTPUT_CONTRACT_ERROR,
            message=message,
            agent_name=agent_name,
            retryable=False,
            details=details,
        )
