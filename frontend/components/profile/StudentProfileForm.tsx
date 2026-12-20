"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";

import { AnimatedContainer } from "@/components/ui/AnimatedContainer";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import {
  AlertIcon,
  AnimatedCheckIcon,
  ArrowRightIcon,
} from "@/components/ui/Icons";
import {
  FieldLabel,
  FieldMessage,
  TextArea,
  TextInput,
} from "@/components/ui/Input";
import { SectionCard } from "@/components/ui/SectionCard";
import type { ProfileInput } from "@/types";

import {
  buildProfileInput,
  INITIAL_PROFILE_FORM_VALUES,
  listEmptyOptionalFields,
  validateProfileForm,
  type ProfileFormErrors,
  type ProfileFormField,
  type ProfileFormValues,
} from "./profileValidation";

const REQUIRED_FIELDS: ProfileFormField[] = [
  "degree",
  "program",
  "field_of_study",
];

const ALL_FIELDS: ProfileFormField[] = [
  "degree",
  "program",
  "field_of_study",
  "semester",
  "cgpa",
  "university",
  "nationality",
  "domicile",
  "location",
  "target_scholarship_field",
  "preferences",
  "financial_info",
];

export function StudentProfileForm() {
  const [values, setValues] = useState<ProfileFormValues>(
    INITIAL_PROFILE_FORM_VALUES
  );
  const [errors, setErrors] = useState<ProfileFormErrors>({});
  const [submittedProfile, setSubmittedProfile] = useState<ProfileInput | null>(
    null
  );

  const errorCount = Object.keys(errors).length;

  // Progress derived strictly from actual entered fields (never fabricated)
  const filledRequiredCount = REQUIRED_FIELDS.filter(
    (key) => values[key].trim().length > 0
  ).length;
  const filledTotalCount = ALL_FIELDS.filter(
    (key) => values[key].trim().length > 0
  ).length;
  const completionPercent = Math.round(
    (filledTotalCount / ALL_FIELDS.length) * 100
  );

  function handleFieldChange(field: ProfileFormField) {
    return (
      event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ): void => {
      const nextValue = event.target.value;

      setValues((prev) => ({
        ...prev,
        [field]: nextValue,
      }));

      setErrors((prev) => {
        if (!prev[field]) {
          return prev;
        }
        const next = { ...prev };
        delete next[field];
        return next;
      });

      if (submittedProfile !== null) {
        setSubmittedProfile(null);
      }
    };
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault();

    const validationErrors = validateProfileForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmittedProfile(null);
      return;
    }

    setErrors({});
    setSubmittedProfile(buildProfileInput(values));
  }

  function handleReset(): void {
    setValues(INITIAL_PROFILE_FORM_VALUES);
    setErrors({});
    setSubmittedProfile(null);
  }

  const emptyOptionalFields = submittedProfile
    ? listEmptyOptionalFields(submittedProfile)
    : [];

  return (
    <div className="space-y-6">
      {/* Live Profile Progress Bar (calculated strictly from entered fields) */}
      <AnimatedContainer delayMs={40}>
        <div className="rounded-2xl border border-ivory-200/90 bg-white p-5 shadow-card">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="text-[11px] font-medium uppercase tracking-[0.14em] text-champagne-700">
                Profile Progress
              </div>
              <p className="mt-0.5 text-sm font-medium text-ink-950">
                {filledRequiredCount} of {REQUIRED_FIELDS.length} required core
                fields · {filledTotalCount} of {ALL_FIELDS.length} total fields
                entered
              </p>
            </div>
            <Badge
              label={
                filledRequiredCount === REQUIRED_FIELDS.length
                  ? "Core Fields Complete"
                  : `${REQUIRED_FIELDS.length - filledRequiredCount} Core Remaining`
              }
              tone={
                filledRequiredCount === REQUIRED_FIELDS.length
                  ? "jade"
                  : "champagne"
              }
              dot
            />
          </div>

          <div
            className="mt-3.5 h-2 w-full overflow-hidden rounded-full bg-ivory-100"
            role="progressbar"
            aria-label="Profile fields entered"
            aria-valuenow={completionPercent}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <div
              className="h-full rounded-full bg-gradient-to-r from-jade-600 to-jade-400 transition-[width] duration-500 ease-out-expo"
              style={{ width: `${completionPercent}%` }}
            />
          </div>
          <p className="mt-2 text-xs text-ink-400">
            Optional fields can remain blank — ScholarshipPilot preserves
            unknown fields as{" "}
            <code className="rounded bg-ivory-100 px-1 py-0.5 font-mono text-[11px] text-ink-700">
              null
            </code>{" "}
            rather than guessing.
          </p>
        </div>
      </AnimatedContainer>

      {/* Validation Alert Summary */}
      {errorCount > 0 ? (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-2xl border border-red-200/90 bg-red-50/85 px-4 py-3.5 text-sm text-red-800 animate-field-error"
        >
          <AlertIcon className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
          <p className="font-medium">
            Please resolve{" "}
            {errorCount === 1
              ? "1 validation issue"
              : `${errorCount} validation issues`}{" "}
            highlighted below before preparing your profile.
          </p>
        </div>
      ) : null}

      {/* Animated Local Confirmation State */}
      {submittedProfile ? (
        <div
          role="status"
          className="overflow-hidden rounded-2xl border border-jade-200 bg-jade-50/75 p-5 shadow-card animate-fade-up sm:p-6"
        >
          <div className="flex flex-wrap items-start gap-4">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-jade-200 bg-jade-600 text-white shadow-subtle">
              <AnimatedCheckIcon className="h-5 w-5" />
            </span>

            <div className="min-w-0 flex-1">
              <div className="mb-1.5">
                <Badge label="Ready for ProfileAgent" tone="jade" dot />
              </div>
              <h2 className="text-base font-semibold tracking-[-0.015em] text-jade-900">
                Profile information is ready for processing.
              </h2>
              <p className="mt-1 text-sm leading-relaxed text-jade-900/80">
                Validated locally in frontend state using the{" "}
                <code className="rounded bg-white/80 px-1.5 py-0.5 font-mono text-xs text-jade-900">
                  ProfileInput
                </code>{" "}
                contract. No backend API request or database write has been
                performed yet.
              </p>
            </div>
          </div>

          {emptyOptionalFields.length > 0 ? (
            <div className="mt-4 rounded-xl border border-jade-200/80 bg-white/90 p-4">
              <p className="text-xs font-medium text-ink-700">
                Optional fields left empty (preserved as{" "}
                <code className="rounded bg-ivory-100 px-1 py-0.5 font-mono text-[11px]">
                  null
                </code>{" "}
                — never fabricated):
              </p>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {emptyOptionalFields.map((fieldLabel) => (
                  <span
                    key={fieldLabel}
                    className="rounded-full border border-ivory-200 bg-ivory-50 px-2.5 py-0.5 text-xs text-ink-700"
                  >
                    {fieldLabel}
                  </span>
                ))}
              </div>
            </div>
          ) : (
            <p className="mt-4 text-xs font-medium text-jade-900">
              All optional profile fields were provided.
            </p>
          )}

          <details className="mt-4 rounded-xl border border-jade-200/80 bg-white/90 p-3.5 transition-colors">
            <summary className="cursor-pointer select-none text-xs font-medium text-ink-800 hover:text-jade-700">
              Inspect structured ProfileInput payload
            </summary>
            <pre className="mt-3 overflow-x-auto rounded-xl border border-obsidian-800 bg-obsidian-950 p-4 font-mono text-xs leading-relaxed text-ivory-100">
              {JSON.stringify(submittedProfile, null, 2)}
            </pre>
          </details>
        </div>
      ) : null}

      {/* Sectioned Onboarding Form */}
      <form onSubmit={handleSubmit} noValidate className="space-y-6">
        <AnimatedContainer delayMs={80}>
          <SectionCard
            indexLabel="01"
            title="Academic Information"
            subtitle="Core academic background used to match degree level, discipline, and GPA eligibility criteria."
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <FieldLabel htmlFor="degree" label="Degree" required />
                <TextInput
                  id="degree"
                  name="degree"
                  type="text"
                  value={values.degree}
                  onChange={handleFieldChange("degree")}
                  placeholder="e.g., BS, MS, BSc"
                  hasError={Boolean(errors.degree)}
                  aria-describedby={errors.degree ? "degree-error" : undefined}
                />
                <FieldMessage id="degree-error" error={errors.degree} />
              </div>

              <div>
                <FieldLabel htmlFor="program" label="Program" required />
                <TextInput
                  id="program"
                  name="program"
                  type="text"
                  value={values.program}
                  onChange={handleFieldChange("program")}
                  placeholder="e.g., Software Engineering"
                  hasError={Boolean(errors.program)}
                  aria-describedby={
                    errors.program ? "program-error" : undefined
                  }
                />
                <FieldMessage id="program-error" error={errors.program} />
              </div>

              <div className="sm:col-span-2">
                <FieldLabel
                  htmlFor="field_of_study"
                  label="Field of Study"
                  required
                />
                <TextInput
                  id="field_of_study"
                  name="field_of_study"
                  type="text"
                  value={values.field_of_study}
                  onChange={handleFieldChange("field_of_study")}
                  placeholder="e.g., Computer Science, Electrical Engineering"
                  hasError={Boolean(errors.field_of_study)}
                  aria-describedby={
                    errors.field_of_study ? "field_of_study-error" : undefined
                  }
                />
                <FieldMessage
                  id="field_of_study-error"
                  error={errors.field_of_study}
                />
              </div>

              <div>
                <FieldLabel htmlFor="semester" label="Semester" />
                <TextInput
                  id="semester"
                  name="semester"
                  type="number"
                  inputMode="numeric"
                  min={1}
                  step={1}
                  value={values.semester}
                  onChange={handleFieldChange("semester")}
                  placeholder="e.g., 7 (leave empty if graduated)"
                  hasError={Boolean(errors.semester)}
                  aria-describedby={
                    errors.semester ? "semester-error" : "semester-help"
                  }
                />
                <FieldMessage
                  id={errors.semester ? "semester-error" : "semester-help"}
                  error={errors.semester}
                  helpText="Whole number starting at 1. Leave empty if not currently enrolled."
                />
              </div>

              <div>
                <FieldLabel htmlFor="cgpa" label="CGPA" />
                <TextInput
                  id="cgpa"
                  name="cgpa"
                  type="number"
                  inputMode="decimal"
                  min={0}
                  max={4}
                  step={0.01}
                  value={values.cgpa}
                  onChange={handleFieldChange("cgpa")}
                  placeholder="e.g., 3.65"
                  hasError={Boolean(errors.cgpa)}
                  aria-describedby={errors.cgpa ? "cgpa-error" : "cgpa-help"}
                />
                <FieldMessage
                  id={errors.cgpa ? "cgpa-error" : "cgpa-help"}
                  error={errors.cgpa}
                  helpText="0.00 to 4.00 scale. Leave empty if unknown rather than estimating."
                />
              </div>

              <div className="sm:col-span-2">
                <FieldLabel htmlFor="university" label="University" />
                <TextInput
                  id="university"
                  name="university"
                  type="text"
                  value={values.university}
                  onChange={handleFieldChange("university")}
                  placeholder="e.g., University of Agriculture, Faisalabad"
                />
              </div>
            </div>
          </SectionCard>
        </AnimatedContainer>

        <AnimatedContainer delayMs={130}>
          <SectionCard
            indexLabel="02"
            title="Personal & Eligibility Information"
            subtitle="Geographic and citizenship details commonly evaluated by international scholarship authorities."
          >
            <div className="grid gap-5 sm:grid-cols-3">
              <div>
                <FieldLabel htmlFor="nationality" label="Nationality" />
                <TextInput
                  id="nationality"
                  name="nationality"
                  type="text"
                  value={values.nationality}
                  onChange={handleFieldChange("nationality")}
                  placeholder="e.g., Pakistani"
                />
              </div>

              <div>
                <FieldLabel htmlFor="domicile" label="Domicile" />
                <TextInput
                  id="domicile"
                  name="domicile"
                  type="text"
                  value={values.domicile}
                  onChange={handleFieldChange("domicile")}
                  placeholder="e.g., Punjab"
                />
              </div>

              <div>
                <FieldLabel htmlFor="location" label="Location" />
                <TextInput
                  id="location"
                  name="location"
                  type="text"
                  value={values.location}
                  onChange={handleFieldChange("location")}
                  placeholder="e.g., Faisalabad, Pakistan"
                />
              </div>
            </div>
          </SectionCard>
        </AnimatedContainer>

        <AnimatedContainer delayMs={180}>
          <SectionCard
            indexLabel="03"
            title="Scholarship Preferences"
            subtitle="Target academic discipline and study-abroad goals used to focus future international scholarship discovery."
          >
            <div className="space-y-5">
              <div>
                <FieldLabel
                  htmlFor="target_scholarship_field"
                  label="Target Scholarship Field"
                />
                <TextInput
                  id="target_scholarship_field"
                  name="target_scholarship_field"
                  type="text"
                  value={values.target_scholarship_field}
                  onChange={handleFieldChange("target_scholarship_field")}
                  placeholder="e.g., Artificial Intelligence, Data Science, Renewable Energy"
                />
              </div>

              <div>
                <FieldLabel htmlFor="preferences" label="Preferences" />
                <TextArea
                  id="preferences"
                  name="preferences"
                  rows={3}
                  value={values.preferences}
                  onChange={handleFieldChange("preferences")}
                  placeholder="e.g., Preferred regions (Europe, UK), fully funded Master's programmes, English-taught courses"
                />
              </div>
            </div>
          </SectionCard>
        </AnimatedContainer>

        <AnimatedContainer delayMs={220}>
          <SectionCard
            indexLabel="04"
            title="Financial Information"
            subtitle="Optional financial context for need-based or partially funded international scholarship criteria."
          >
            <div>
              <FieldLabel
                htmlFor="financial_info"
                label="Financial Information"
              />
              <TextArea
                id="financial_info"
                name="financial_info"
                rows={3}
                value={values.financial_info}
                onChange={handleFieldChange("financial_info")}
                placeholder="e.g., Need-based funding required; family financial support context"
              />
              <FieldMessage helpText="Optional. Leave empty if you prefer not to share financial details at this stage." />
            </div>
          </SectionCard>
        </AnimatedContainer>

        {/* Action Footer */}
        <AnimatedContainer delayMs={260}>
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-ivory-200/90 bg-white px-6 py-4 shadow-card">
            <p className="text-xs leading-relaxed text-ink-500">
              Fields marked with <span className="text-jade-600">*</span> are
              required. Unfilled optional fields remain{" "}
              <code className="rounded bg-ivory-100 px-1 py-0.5 font-mono text-[11px]">
                null
              </code>{" "}
              for <span className="font-medium text-ink-800">ProfileAgent</span>{" "}
              to identify accurately.
            </p>
            <div className="flex items-center gap-2.5">
              <Button type="button" variant="secondary" onClick={handleReset}>
                Reset
              </Button>
              <Button type="submit" variant="primary">
                <span>Prepare Profile</span>
                <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Button>
            </div>
          </div>
        </AnimatedContainer>
      </form>
    </div>
  );
}
