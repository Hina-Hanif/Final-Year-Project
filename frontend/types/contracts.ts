/**
 * Frontend TypeScript DTO interfaces aligned with the canonical ScholarshipPilot
 * domain entities defined in Python under `shared/schemas/`.
 *
 * These are structural presentation/API contracts only. Canonical schema
 * validation remains owned by the backend `shared/schemas/` package.
 */

export type EligibilityStatus =
  | "Strong Match"
  | "Possible Match"
  | "Not Eligible";

export type VerificationStatus = "Ready" | "Not Ready" | "Needs Review";

export type ApplicationCaseStatus =
  | "Draft"
  | "In Progress"
  | "Ready"
  | "Not Ready";

export type TaskStatus = "Pending" | "In Progress" | "Completed" | "Blocked";

export type TaskPriority = "Low" | "Medium" | "High" | "Critical";

export interface SourceEvidence {
  id?: string | null;
  source_url: string;
  source_title?: string | null;
  evidence_excerpt?: string | null;
  retrieved_at?: string | null;
  is_official?: boolean;
}

export interface ProfileInput {
  student_id?: string | null;
  degree: string | null;
  program: string | null;
  semester: number | null;
  cgpa: number | null;
  field_of_study: string | null;
  university: string | null;
  nationality: string | null;
  domicile: string | null;
  location: string | null;
  financial_info: Record<string, unknown> | null;
  target_scholarship_field: string | null;
  preferences: Record<string, unknown> | null;
}

export interface StudentProfile {
  id?: string | null;
  student_id?: string | null;
  degree: string;
  program: string;
  field_of_study: string;
  semester?: number | null;
  cgpa?: number | null;
  university?: string | null;
  nationality?: string | null;
  domicile?: string | null;
  location?: string | null;
  financial_info?: Record<string, unknown> | null;
  target_scholarship_field?: string | null;
  preferences?: Record<string, unknown> | null;
  missing_fields: string[];
}

export interface ScholarshipRequirement {
  id: string;
  scholarship_id: string;
  name: string;
  description: string;
  mandatory: boolean;
  evidence_needed?: string | null;
  source_evidence: SourceEvidence[];
}

export interface Scholarship {
  id: string;
  name: string;
  provider: string;
  description: string;
  official_source: SourceEvidence;
  deadline?: string | null;
  requirements: ScholarshipRequirement[];
}

export interface StudentDocument {
  id: string;
  student_id: string;
  document_type: string;
  file_reference: string;
  extracted_text?: string | null;
  verification_status: "Pending" | "Verified" | "Needs Review" | "Rejected";
}

export interface ScholarshipApplicationCase {
  id: string;
  student_id: string;
  scholarship_id: string;
  status: ApplicationCaseStatus;
  readiness_score?: number | null;
  created_at: string;
}

export interface ApplicationTask {
  id: string;
  case_id: string;
  title: string;
  description?: string | null;
  priority: TaskPriority;
  status: TaskStatus;
  dependency_ids: string[];
}

export interface EligibilityResult {
  status: EligibilityStatus;
  reason: string;
  scholarship_id?: string | null;
  matching_requirements: string[];
  failed_requirements: string[];
  missing_information: string[];
  source_evidence: SourceEvidence[];
  confidence?: number | null;
  uncertainty_notes: string[];
}

export interface VerificationResult {
  status: VerificationStatus;
  case_id?: string | null;
  missing_information: string[];
  missing_documents: string[];
  inconsistencies: string[];
  warnings: string[];
  source_evidence: SourceEvidence[];
}
