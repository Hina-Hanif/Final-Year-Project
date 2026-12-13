"""Reusable base agent interface implementing Input -> Processing -> Output."""

from __future__ import annotations

from abc import ABC, abstractmethod
from dataclasses import dataclass
from typing import Generic, TypeVar, get_origin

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
    AgentInputError,
    AgentOutputError,
)

InputT = TypeVar("InputT")
OutputT = TypeVar("OutputT")


def _format_type_name(expected_type: object) -> str:
    return getattr(expected_type, "__name__", repr(expected_type))


@dataclass(frozen=True)
class AgentResult(Generic[OutputT]):
    """Structured execution envelope returned by ``BaseAgent.execute``."""

    agent_name: AgentName
    status: AgentStatus
    output: OutputT | None = None
    error: AgentErrorDetail | None = None
    correlation_id: str | None = None

    def __post_init__(self) -> None:
        if self.status is AgentStatus.SUCCESS:
            if self.output is None:
                raise ValueError("Successful AgentResult must include an output.")
            if self.error is not None:
                raise ValueError("Successful AgentResult cannot include an error.")
        elif self.status is AgentStatus.FAILED:
            if self.error is None:
                raise ValueError("Failed AgentResult must include an error.")
            if self.output is not None:
                raise ValueError("Failed AgentResult cannot include an output.")

    @property
    def is_success(self) -> bool:
        """Return True when the agent completed without error."""
        return self.status is AgentStatus.SUCCESS

    @classmethod
    def success(
        cls,
        *,
        agent_name: AgentName,
        output: OutputT,
        correlation_id: str | None = None,
    ) -> AgentResult[OutputT]:
        """Construct a successful ``AgentResult``."""
        return cls(
            agent_name=agent_name,
            status=AgentStatus.SUCCESS,
            output=output,
            error=None,
            correlation_id=correlation_id,
        )

    @classmethod
    def failure(
        cls,
        *,
        agent_name: AgentName,
        error: AgentErrorDetail,
        correlation_id: str | None = None,
    ) -> AgentResult[OutputT]:
        """Construct a failed ``AgentResult``."""
        return cls(
            agent_name=agent_name,
            status=AgentStatus.FAILED,
            output=None,
            error=error,
            correlation_id=correlation_id,
        )


class BaseAgent(ABC, Generic[InputT, OutputT]):
    """Abstract base contract for all six ScholarshipPilot AI agents.

    Every agent implements the same architectural pattern:
        Agent Input -> Agent Processing -> Structured Agent Output

    Subclasses declare their canonical ``name``, ``input_type``,
    ``output_type``, and implement ``process``. Standardized input/output
    contract validation and graceful error handling are provided by ``execute``.
    """

    def __init__(self, llm_provider: LLMProvider | None = None) -> None:
        if llm_provider is not None and not isinstance(llm_provider, LLMProvider):
            raise TypeError(
                "llm_provider must implement the LLMProvider protocol or be None."
            )
        self._llm_provider = llm_provider

    @property
    @abstractmethod
    def name(self) -> AgentName:
        """Canonical FYP identifier for this agent."""

    @property
    @abstractmethod
    def input_type(self) -> type[InputT]:
        """Expected structured input type for this agent."""

    @property
    @abstractmethod
    def output_type(self) -> type[OutputT]:
        """Expected structured output type produced by this agent."""

    @property
    def llm_provider(self) -> LLMProvider | None:
        """Optional provider-agnostic LLM interface for future AI reasoning."""
        return self._llm_provider

    def validate_input(self, agent_input: InputT, context: AgentContext) -> None:
        """Verify that ``agent_input`` matches ``input_type``.

        Subclasses may override this hook (calling ``super().validate_input``)
        to enforce agent-specific input preconditions.
        """
        expected = get_origin(self.input_type) or self.input_type
        if not isinstance(agent_input, expected):
            raise AgentInputError(
                agent_name=self.name,
                message=(
                    f"{self.name.value} expected input of type "
                    f"{_format_type_name(self.input_type)}, "
                    f"got {type(agent_input).__name__}."
                ),
            )

    @abstractmethod
    def process(self, agent_input: InputT, context: AgentContext) -> OutputT:
        """Process validated input and return the agent's structured output."""

    def validate_output(self, agent_output: OutputT, context: AgentContext) -> None:
        """Verify that ``agent_output`` matches ``output_type``.

        Subclasses may override this hook (calling ``super().validate_output``)
        to enforce additional structured-output or source-grounding invariants.
        """
        expected = get_origin(self.output_type) or self.output_type
        if not isinstance(agent_output, expected):
            raise AgentOutputError(
                agent_name=self.name,
                message=(
                    f"{self.name.value} expected output of type "
                    f"{_format_type_name(self.output_type)}, "
                    f"got {type(agent_output).__name__}."
                ),
            )

    def execute(
        self,
        agent_input: InputT,
        context: AgentContext | None = None,
    ) -> AgentResult[OutputT]:
        """Run the standardized Input -> Processing -> Structured Output cycle.

        All ``AgentError`` instances and unexpected exceptions are converted
        into a failed ``AgentResult`` so caller state is never corrupted by an
        unhandled agent crash.
        """
        resolved_context = context if context is not None else AgentContext()

        try:
            self.validate_input(agent_input, resolved_context)
            output = self.process(agent_input, resolved_context)
            self.validate_output(output, resolved_context)
        except AgentError as exc:
            return AgentResult.failure(
                agent_name=self.name,
                error=exc.detail,
                correlation_id=resolved_context.correlation_id,
            )
        except Exception as exc:  # noqa: BLE001
            return AgentResult.failure(
                agent_name=self.name,
                error=AgentErrorDetail(
                    code=AgentErrorCode.PROCESSING_ERROR,
                    message=str(exc) or f"Unexpected error in {self.name.value}.",
                    agent_name=self.name,
                    details={"exception_type": type(exc).__name__},
                ),
                correlation_id=resolved_context.correlation_id,
            )

        return AgentResult.success(
            agent_name=self.name,
            output=output,
            correlation_id=resolved_context.correlation_id,
        )
