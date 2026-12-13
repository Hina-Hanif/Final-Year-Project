"""Public exports for the ScholarshipPilot AI Agent Interface foundation."""

from agent.interfaces.base import AgentResult, BaseAgent, InputT, OutputT
from agent.interfaces.contracts import (
    AgentContext,
    AgentName,
    AgentStatus,
    LLMProvider,
)
from agent.interfaces.errors import (
    AgentError,
    AgentErrorCode,
    AgentErrorDetail,
    AgentGroundingError,
    AgentInputError,
    AgentOutputError,
    AgentProcessingError,
)

__all__ = [
    "AgentContext",
    "AgentError",
    "AgentErrorCode",
    "AgentErrorDetail",
    "AgentGroundingError",
    "AgentInputError",
    "AgentName",
    "AgentOutputError",
    "AgentProcessingError",
    "AgentResult",
    "AgentStatus",
    "BaseAgent",
    "InputT",
    "LLMProvider",
    "OutputT",
]
