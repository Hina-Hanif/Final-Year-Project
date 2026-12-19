import type { EligibilityResult, Scholarship } from "@/types";

/**
 * Service contract for future Scholarship & Eligibility backend API integration.
 */
export interface ScholarshipServiceContract {
  listScholarships(): Promise<Scholarship[]>;
  getScholarshipById(scholarshipId: string): Promise<Scholarship | null>;
  getEligibilityResult(scholarshipId: string): Promise<EligibilityResult | null>;
}
