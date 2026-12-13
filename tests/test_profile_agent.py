"""Focused unit tests for the Step 3 ProfileAgent foundation."""

from __future__ import annotations

from agent import (
    AgentContext,
    AgentErrorCode,
    AgentName,
    AgentResult,
    AgentStatus,
    BaseAgent,
    ProfileAgent,
)
from shared.schemas import ProfileInput, StudentProfile


def test_profile_agent_contract_metadata() -> None:
    agent = ProfileAgent()

    assert isinstance(agent, BaseAgent)
    assert agent.name is AgentName.PROFILE_AGENT
    assert agent.input_type is ProfileInput
    assert agent.output_type is StudentProfile
    assert agent.llm_provider is None


def test_execute_returns_student_profile_preserving_explicit_values() -> None:
    agent = ProfileAgent()
    profile_input = ProfileInput(
        student_id="stu-001",
        degree="BS",
        program="Software Engineering",
        semester=7,
        cgpa=3.65,
        field_of_study="Computer Science",
        university="University of Agriculture, Faisalabad",
        nationality="Pakistani",
        domicile="Punjab",
        location="Faisalabad",
        financial_info={"annual_family_income_pkr": 1200000},
        target_scholarship_field="Artificial Intelligence",
        preferences={"preferred_regions": ["Europe"]},
    )
    context = AgentContext(correlation_id="req-profile-1")

    result = agent.execute(profile_input, context=context)

    assert isinstance(result, AgentResult)
    assert result.is_success is True
    assert result.status is AgentStatus.SUCCESS
    assert result.agent_name is AgentName.PROFILE_AGENT
    assert result.correlation_id == "req-profile-1"
    assert result.error is None
    assert isinstance(result.output, StudentProfile)
    assert result.output.student_id == "stu-001"
    assert result.output.degree == "BS"
    assert result.output.program == "Software Engineering"
    assert result.output.semester == 7
    assert result.output.cgpa == 3.65
    assert result.output.field_of_study == "Computer Science"
    assert result.output.university == "University of Agriculture, Faisalabad"
    assert result.output.nationality == "Pakistani"
    assert result.output.domicile == "Punjab"
    assert result.output.location == "Faisalabad"
    assert result.output.financial_info == {"annual_family_income_pkr": 1200000}
    assert result.output.target_scholarship_field == "Artificial Intelligence"
    assert result.output.preferences == {"preferred_regions": ["Europe"]}
    assert result.output.missing_fields == []


def test_execute_does_not_fabricate_missing_optional_information() -> None:
    agent = ProfileAgent()
    profile_input = ProfileInput(
        degree="BS",
        program="Software Engineering",
        field_of_study="Computer Science",
    )

    result = agent.execute(profile_input)

    assert result.is_success is True
    assert isinstance(result.output, StudentProfile)
    assert result.output.semester is None
    assert result.output.cgpa is None
    assert result.output.university is None
    assert result.output.nationality is None
    assert result.output.domicile is None
    assert result.output.location is None
    assert result.output.financial_info is None
    assert result.output.target_scholarship_field is None
    assert result.output.preferences is None
    assert "cgpa" in result.output.missing_fields
    assert "semester" in result.output.missing_fields
    assert "university" in result.output.missing_fields
    assert "domicile" in result.output.missing_fields
    assert "location" in result.output.missing_fields
    assert "financial_info" in result.output.missing_fields
    assert "target_scholarship_field" in result.output.missing_fields
    assert "preferences" in result.output.missing_fields


def test_execute_rejects_wrong_input_type_via_base_agent_error_contract() -> None:
    agent = ProfileAgent()

    result = agent.execute({"degree": "BS"})  # type: ignore[arg-type]

    assert isinstance(result, AgentResult)
    assert result.is_success is False
    assert result.status is AgentStatus.FAILED
    assert result.output is None
    assert result.error is not None
    assert result.error.code is AgentErrorCode.VALIDATION_ERROR
    assert result.error.agent_name is AgentName.PROFILE_AGENT


def test_execute_rejects_missing_required_core_fields() -> None:
    agent = ProfileAgent()
    incomplete_input = ProfileInput(cgpa=3.5)

    result = agent.execute(incomplete_input)

    assert result.is_success is False
    assert result.status is AgentStatus.FAILED
    assert result.output is None
    assert result.error is not None
    assert result.error.code is AgentErrorCode.MISSING_REQUIRED_DATA
    assert result.error.agent_name is AgentName.PROFILE_AGENT
    assert result.error.details["missing_required_fields"] == [
        "degree",
        "program",
        "field_of_study",
    ]


def test_execute_rejects_invalid_schema_values_via_error_contract() -> None:
    agent = ProfileAgent()
    invalid_cgpa_input = ProfileInput(
        degree="BS",
        program="Software Engineering",
        field_of_study="Computer Science",
        cgpa=4.8,
    )

    result = agent.execute(invalid_cgpa_input)

    assert result.is_success is False
    assert result.status is AgentStatus.FAILED
    assert result.output is None
    assert result.error is not None
    assert result.error.code is AgentErrorCode.VALIDATION_ERROR
    assert result.error.agent_name is AgentName.PROFILE_AGENT
