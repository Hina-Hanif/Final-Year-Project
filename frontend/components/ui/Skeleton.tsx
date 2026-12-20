interface SkeletonProps {
  className?: string;
  dark?: boolean;
}

export function Skeleton({ className = "", dark = false }: SkeletonProps) {
  return (
    <div
      aria-hidden="true"
      className={`animate-shimmer rounded-lg ${
        dark ? "sp-shimmer-dark" : "sp-shimmer"
      } ${className}`}
    />
  );
}

export function SkeletonText({
  lines = 3,
  className = "",
}: {
  lines?: number;
  className?: string;
}) {
  const widths = ["w-full", "w-11/12", "w-3/4", "w-5/6"];
  return (
    <div className={`space-y-2.5 ${className}`} aria-hidden="true">
      {Array.from({ length: lines }).map((_, idx) => (
        <Skeleton
          key={idx}
          className={`h-3 ${widths[idx % widths.length]}`}
        />
      ))}
    </div>
  );
}

export function SkeletonListRow() {
  return (
    <div
      className="flex items-center justify-between gap-4 rounded-xl border border-ivory-200/70 bg-ivory-50/50 px-4 py-3.5"
      aria-hidden="true"
    >
      <div className="flex min-w-0 flex-1 items-center gap-3">
        <Skeleton className="h-5 w-5 shrink-0 rounded-full" />
        <div className="min-w-0 flex-1 space-y-2">
          <Skeleton className="h-3.5 w-2/5" />
          <Skeleton className="h-2.5 w-3/5" />
        </div>
      </div>
      <Skeleton className="h-6 w-20 shrink-0 rounded-full" />
    </div>
  );
}

export function SkeletonCard({
  label,
}: {
  label?: string;
}) {
  return (
    <div
      className="rounded-2xl border border-ivory-200/80 bg-white/85 p-5 shadow-subtle"
      aria-hidden="true"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-2">
          {label ? (
            <span className="inline-block text-[10px] font-medium uppercase tracking-[0.14em] text-ink-400">
              {label}
            </span>
          ) : null}
          <Skeleton className="h-4 w-44" />
          <Skeleton className="h-3 w-28" />
        </div>
        <Skeleton className="h-6 w-24 rounded-full" />
      </div>
      <SkeletonText lines={2} className="mt-4" />
      <div className="mt-5 flex items-center justify-between border-t border-ivory-100 pt-3.5">
        <Skeleton className="h-3 w-28" />
        <Skeleton className="h-7 w-24 rounded-lg" />
      </div>
    </div>
  );
}

export function SkeletonProfileSection() {
  return (
    <div
      className="rounded-2xl border border-ivory-200/80 bg-white p-6 shadow-subtle"
      aria-hidden="true"
    >
      <Skeleton className="h-4 w-40" />
      <Skeleton className="mt-2 h-3 w-64" />
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Skeleton className="h-3 w-20" />
          <Skeleton className="h-10 w-full rounded-xl" />
        </div>
        <div className="space-y-2">
          <Skeleton className="h-3 w-24" />
          <Skeleton className="h-10 w-full rounded-xl" />
        </div>
      </div>
    </div>
  );
}
