import { cn } from "@/lib/utils";

export function EventCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-2xl border border-border/40 bg-card/60 backdrop-blur-xl">
      <div className="h-1 w-full bg-muted animate-pulse" />
      <div className="h-44 animate-pulse bg-muted/40" />
      <div className="p-5 space-y-3">
        <div className="flex gap-1.5">
          <div className="h-5 w-16 animate-pulse rounded-full bg-muted" />
          <div className="h-5 w-12 animate-pulse rounded-full bg-muted" />
        </div>
        <div className="h-5 w-3/4 animate-pulse rounded-lg bg-muted" />
        <div className="space-y-2">
          <div className="h-3.5 w-full animate-pulse rounded bg-muted" />
          <div className="h-3.5 w-2/3 animate-pulse rounded bg-muted" />
        </div>
        <div className="space-y-2">
          <div className="flex items-center gap-2.5">
            <div className="h-6 w-6 animate-pulse rounded-md bg-muted" />
            <div className="h-3.5 w-1/2 animate-pulse rounded bg-muted" />
          </div>
          <div className="flex items-center gap-2.5">
            <div className="h-6 w-6 animate-pulse rounded-md bg-muted" />
            <div className="h-3.5 w-2/3 animate-pulse rounded bg-muted" />
          </div>
        </div>
        <div className="flex justify-between pt-3 border-t border-border/30">
          <div className="h-3 w-12 animate-pulse rounded bg-muted" />
          <div className="h-8 w-20 animate-pulse rounded-lg bg-muted" />
        </div>
      </div>
    </div>
  );
}
