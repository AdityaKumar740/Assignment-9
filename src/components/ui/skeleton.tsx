import { cn } from "@/lib/utils";

export function Skeleton({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("animate-pulse rounded-lg bg-ink/[0.07]", className)} aria-hidden="true" {...props} />;
}

export function CardSkeleton() {
  return (
    <div className="surface-card overflow-hidden p-4" aria-label="Loading content" role="status">
      <Skeleton className="h-40 w-full rounded-xl" />
      <Skeleton className="mt-4 h-5 w-2/3" />
      <Skeleton className="mt-2 h-4 w-1/2" />
    </div>
  );
}
