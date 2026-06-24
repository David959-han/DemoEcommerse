import { cn } from "@/lib/utils";

interface SkeletonProps {
  className?: string;
}

export function Skeleton({ className }: SkeletonProps) {
  return (
    <div className={cn("animate-pulse rounded-lg bg-surface-800/60", className)} />
  );
}

export function TableSkeleton({ rows = 6, cols = 5 }: { rows?: number; cols?: number }) {
  return (
    <div className="rounded-2xl border border-white/8 bg-surface-900/80 overflow-hidden">
      {/* Header */}
      <div className="flex gap-4 px-4 py-3 border-b border-white/5">
        {Array.from({ length: cols }).map((_, i) => (
          <Skeleton key={i} className="h-3 flex-1 max-w-24" />
        ))}
      </div>
      {/* Rows */}
      {Array.from({ length: rows }).map((_, r) => (
        <div key={r} className="flex items-center gap-4 px-4 py-3.5 border-b border-white/4 last:border-0">
          <Skeleton className="w-8 h-8 rounded-lg shrink-0" />
          {Array.from({ length: cols - 1 }).map((_, c) => (
            <Skeleton key={c} className={cn("h-3 flex-1", c === 0 ? "max-w-40" : c === cols - 2 ? "max-w-16" : "max-w-24")} />
          ))}
        </div>
      ))}
    </div>
  );
}

export function CardSkeleton() {
  return (
    <div className="p-4 rounded-2xl border border-white/8 bg-surface-900/80 space-y-3">
      <div className="flex items-center gap-3">
        <Skeleton className="w-10 h-10 rounded-xl" />
        <div className="space-y-1.5 flex-1">
          <Skeleton className="h-3 w-32" />
          <Skeleton className="h-2.5 w-24" />
        </div>
      </div>
      <Skeleton className="h-px w-full" />
      <div className="grid grid-cols-3 gap-2">
        {[0, 1, 2].map(i => <Skeleton key={i} className="h-8 rounded-lg" />)}
      </div>
    </div>
  );
}

export function StatCardSkeleton() {
  return (
    <div className="flex items-center gap-3 p-3 rounded-xl border border-white/8 bg-surface-900/80">
      <Skeleton className="w-8 h-8 rounded-lg shrink-0" />
      <div className="space-y-1.5">
        <Skeleton className="h-5 w-12" />
        <Skeleton className="h-2.5 w-16" />
      </div>
    </div>
  );
}
