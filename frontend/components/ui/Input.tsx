import type { InputHTMLAttributes, TextareaHTMLAttributes } from "react";

const BASE_CONTROL_CLASSES =
  "mt-1.5 block w-full rounded-xl border bg-ivory-50/45 px-3.5 py-2.5 text-sm text-ink-950 placeholder:text-ink-400 transition-all duration-200 ease-out-expo focus:bg-white focus:outline-none focus:ring-4";

function getStateClasses(hasError: boolean): string {
  return hasError
    ? "border-red-300 bg-red-50/30 focus:border-red-500 focus:ring-red-500/15"
    : "border-ivory-300/90 hover:border-ink-400/70 focus:border-jade-600 focus:ring-jade-500/15";
}

interface FieldLabelProps {
  htmlFor: string;
  label: string;
  required?: boolean;
}

export function FieldLabel({
  htmlFor,
  label,
  required = false,
}: FieldLabelProps) {
  return (
    <label
      htmlFor={htmlFor}
      className="flex items-center justify-between gap-2 text-[13px] font-medium text-ink-800"
    >
      <span>
        {label}
        {required ? (
          <span className="ml-1 text-jade-600" aria-hidden="true">
            *
          </span>
        ) : null}
      </span>
      <span
        className={`text-[11px] font-medium tracking-wide ${
          required ? "text-jade-700" : "text-ink-400"
        }`}
      >
        {required ? "Required" : "Optional"}
      </span>
    </label>
  );
}

interface FieldMessageProps {
  id?: string;
  error?: string;
  helpText?: string;
}

export function FieldMessage({ id, error, helpText }: FieldMessageProps) {
  if (error) {
    return (
      <p
        id={id}
        role="alert"
        className="mt-1.5 animate-field-error text-xs font-medium text-red-600"
      >
        {error}
      </p>
    );
  }
  if (helpText) {
    return (
      <p id={id} className="mt-1.5 text-xs text-ink-400">
        {helpText}
      </p>
    );
  }
  return null;
}

interface TextInputProps extends InputHTMLAttributes<HTMLInputElement> {
  hasError?: boolean;
}

export function TextInput({
  hasError = false,
  className = "",
  ...props
}: TextInputProps) {
  return (
    <input
      aria-invalid={hasError || undefined}
      className={`${BASE_CONTROL_CLASSES} ${getStateClasses(hasError)} ${className}`}
      {...props}
    />
  );
}

interface TextAreaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  hasError?: boolean;
}

export function TextArea({
  hasError = false,
  className = "",
  ...props
}: TextAreaProps) {
  return (
    <textarea
      aria-invalid={hasError || undefined}
      className={`${BASE_CONTROL_CLASSES} ${getStateClasses(hasError)} resize-y ${className}`}
      {...props}
    />
  );
}
