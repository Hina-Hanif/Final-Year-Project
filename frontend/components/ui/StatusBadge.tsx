interface StatusBadgeProps {
  label: string;
  tone?: "neutral" | "info";
}

export function StatusBadge({ label, tone = "neutral" }: StatusBadgeProps) {
  const toneClasses =
    tone === "info"
      ? "border-blue-200 bg-blue-50 text-blue-700"
      : "border-slate-200 bg-slate-100 text-slate-700";

  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${toneClasses}`}
    >
      {label}
    </span>
  );
}
