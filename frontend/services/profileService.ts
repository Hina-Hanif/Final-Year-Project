import type { StudentProfile } from "@/types";

/**
 * Service contract for future Student Profile backend API integration.
 */
export interface ProfileServiceContract {
  getProfile(): Promise<StudentProfile | null>;
  saveProfile(profile: Partial<StudentProfile>): Promise<StudentProfile>;
}
