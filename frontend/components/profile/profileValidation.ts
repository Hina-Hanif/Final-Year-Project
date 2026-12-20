import type { ProfileInput } from "@/types";

export interface ProfileFormValues {
  degree: string;
  program: string;
  field_of_study: string;
  semester: string;
  cgpa: string;
  university: string;
  nationality: string;
  domicile: string;
  location: string;
  target_scholarship_field: string;
  preferences: string;
  financial_info: string;
}

export type ProfileFormField = keyof ProfileFormValues;
export type ProfileFormErrors = Partial<Record<ProfileFormField, string>>;

export const INITIAL_PROFILE_FORM_VALUES: ProfileFormValues = {
  degree: "",
  program: "",
  field_of_study: "",
  semester: "",
  cgpa: "",
  university: "",
  nationality: "",
  domicile: "",
  location: "",
  target_scholarship_field: "",
  preferences: "",
  financial_info: "",
};

const OPTIONAL_PROFILE_LABELS: Array<{
  key: keyof Pick<
    ProfileInput,
    | "semester"
    | "cgpa"
    | "university"
    | "nationality"
    | "domicile"
    | "location"
    | "financial_info"
    | "target_scholarship_field"
    | "preferences"
  >;
  label: string;
}> = [
  { key: "semester", label: "Semester" },
  { key: "cgpa", label: "CGPA" },
  { key: "university", label: "University" },
  { key: "nationality", label: "Nationality" },
  { key: "domicile", label: "Domicile" },
  { key: "location", label: "Location" },
  { key: "target_scholarship_field", label: "Target Scholarship Field" },
  { key: "preferences", label: "Preferences" },
  { key: "financial_info", label: "Financial Information" },
];

function toOptionalString(value: string): string | null {
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
}

export function validateProfileForm(
  values: ProfileFormValues
): ProfileFormErrors {
  const errors: ProfileFormErrors = {};

  if (!values.degree.trim()) {
    errors.degree = "Degree is required (e.g., BS, MS, BSc).";
  }

  if (!values.program.trim()) {
    errors.program = "Program is required (e.g., Software Engineering).";
  }

  if (!values.field_of_study.trim()) {
    errors.field_of_study =
      "Field of study is required for international scholarship matching.";
  }

  const trimmedSemester = values.semester.trim();
  if (trimmedSemester.length > 0) {
    if (!/^-?\d+$/.test(trimmedSemester)) {
      errors.semester = "Semester must be a whole number of at least 1.";
    } else {
      const parsedSemester = Number(trimmedSemester);
      if (!Number.isInteger(parsedSemester) || parsedSemester < 1) {
        errors.semester = "Semester cannot be less than 1.";
      }
    }
  }

  const trimmedCgpa = values.cgpa.trim();
  if (trimmedCgpa.length > 0) {
    const parsedCgpa = Number(trimmedCgpa);
    if (!Number.isFinite(parsedCgpa)) {
      errors.cgpa = "CGPA must be a valid number between 0.00 and 4.00.";
    } else if (parsedCgpa < 0 || parsedCgpa > 4) {
      errors.cgpa = "CGPA must be between 0.00 and 4.00.";
    }
  }

  return errors;
}

export function buildProfileInput(values: ProfileFormValues): ProfileInput {
  const trimmedSemester = values.semester.trim();
  const trimmedCgpa = values.cgpa.trim();
  const financialSummary = toOptionalString(values.financial_info);
  const preferencesSummary = toOptionalString(values.preferences);

  return {
    student_id: null,
    degree: toOptionalString(values.degree),
    program: toOptionalString(values.program),
    semester: trimmedSemester.length > 0 ? Number(trimmedSemester) : null,
    cgpa: trimmedCgpa.length > 0 ? Number(trimmedCgpa) : null,
    field_of_study: toOptionalString(values.field_of_study),
    university: toOptionalString(values.university),
    nationality: toOptionalString(values.nationality),
    domicile: toOptionalString(values.domicile),
    location: toOptionalString(values.location),
    financial_info: financialSummary ? { summary: financialSummary } : null,
    target_scholarship_field: toOptionalString(values.target_scholarship_field),
    preferences: preferencesSummary ? { summary: preferencesSummary } : null,
  };
}

export function listEmptyOptionalFields(payload: ProfileInput): string[] {
  return OPTIONAL_PROFILE_LABELS.filter(
    ({ key }) => payload[key] === null || payload[key] === undefined
  ).map(({ label }) => label);
}
