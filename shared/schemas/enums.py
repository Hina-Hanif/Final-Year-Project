"""Shared enums used across ScholarshipPilot AI schemas."""

from __future__ import annotations

from enum import Enum


class EligibilityStatus(str, Enum):
    """Canonical FYP eligibility classification outcomes."""

    STRONG_MATCH = "Strong Match"
    POSSIBLE_MATCH = "Possible Match"
    NOT_ELIGIBLE = "Not Eligible"


class DocumentVerificationStatus(str, Enum):
    """Verification state of an uploaded StudentDocument."""

    PENDING = "Pending"
    VERIFIED = "Verified"
    NEEDS_REVIEW = "Needs Review"
    REJECTED = "Rejected"


class VerificationStatus(str, Enum):
    """Overall pre-submission verification outcome for an application case."""

    READY = "Ready"
    NOT_READY = "Not Ready"
    NEEDS_REVIEW = "Needs Review"


class VerificationIssueCategory(str, Enum):
    """Issue categories checked by VerificationAgent."""

    MISSING_INFORMATION = "missing_information"
    MISSING_MANDATORY_DOCUMENT = "missing_mandatory_document"
    CONTRADICTORY_INFORMATION = "contradictory_information"
    INCONSISTENT_DATA = "inconsistent_data"
    UNSUPPORTED_CLAIM = "unsupported_claim"
    INCOMPLETE_REQUIREMENT = "incomplete_requirement"


class ApplicationCaseStatus(str, Enum):
    """Lifecycle status of a ScholarshipApplicationCase."""

    DRAFT = "Draft"
    IN_PROGRESS = "In Progress"
    READY = "Ready"
    NOT_READY = "Not Ready"


class TaskStatus(str, Enum):
    """Completion status of an ApplicationTask."""

    PENDING = "Pending"
    IN_PROGRESS = "In Progress"
    COMPLETED = "Completed"
    BLOCKED = "Blocked"


class TaskPriority(str, Enum):
    """Priority levels for an ApplicationTask."""

    LOW = "Low"
    MEDIUM = "Medium"
    HIGH = "High"
    CRITICAL = "Critical"
