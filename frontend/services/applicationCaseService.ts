import type {
  ApplicationTask,
  ScholarshipApplicationCase,
  VerificationResult,
} from "@/types";

/**
 * Service contract for future ScholarshipApplicationCase backend API integration.
 */
export interface ApplicationCaseServiceContract {
  listCases(): Promise<ScholarshipApplicationCase[]>;
  getCaseById(caseId: string): Promise<ScholarshipApplicationCase | null>;
  listTasks(caseId: string): Promise<ApplicationTask[]>;
  getVerificationResult(caseId: string): Promise<VerificationResult | null>;
}
