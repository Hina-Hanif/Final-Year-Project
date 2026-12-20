import { Badge, type BadgeTone } from "./Badge";

interface StatusBadgeProps {
  label: string;
  tone?: BadgeTone;
  dot?: boolean;
}

export function StatusBadge({
  label,
  tone = "neutral",
  dot = false,
}: StatusBadgeProps) {
  return <Badge label={label} tone={tone} dot={dot} />;
}
