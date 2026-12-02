import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export interface EmptyStateProps {
  title: string;
  description: string;
  icon?: LucideIcon;
  action?: React.ReactNode;
  className?: string;
}

export function EmptyState({ title, description, icon: Icon, action, className }: EmptyStateProps) {
  return (
    <div className={cn("flex min-h-64 flex-col items-center justify-center rounded-card border border-dashed border-ink/15 bg-white/70 px-6 py-10 text-center", className)}>
      {Icon && <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-orange/15 text-red"><Icon size={22} /></div>}
      <h2 className="font-display text-xl font-bold text-ink">{title}</h2>
      <p className="mt-2 max-w-sm text-sm leading-6 text-ink/60">{description}</p>
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}
