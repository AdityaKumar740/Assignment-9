import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex w-fit items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-bold leading-none",
  {
    variants: {
      variant: {
        default: "border-red/15 bg-red/10 text-red",
        secondary: "border-orange/20 bg-orange/15 text-[#9a4a16]",
        outline: "border-ink/15 bg-white text-ink/70",
        success: "border-[#3c8052]/20 bg-[#3c8052]/10 text-[#28633c]",
      },
    },
    defaultVariants: { variant: "default" },
  },
);

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement>, VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}
