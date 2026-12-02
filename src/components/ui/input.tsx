import * as React from "react";
import { cn } from "@/lib/utils";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  hint?: string;
  error?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, id, label, hint, error, ...props }, ref) => {
    const generatedId = React.useId();
    const inputId = id ?? generatedId;
    const hintId = hint || error ? `${inputId}-message` : undefined;

    return (
      <div className="grid gap-2">
        {label && <label htmlFor={inputId} className="text-sm font-bold text-ink">{label}</label>}
        <input
          ref={ref}
          id={inputId}
          aria-invalid={Boolean(error)}
          aria-describedby={hintId}
          className={cn(
            "h-11 w-full rounded-xl border border-ink/15 bg-white px-3.5 text-sm text-ink shadow-sm transition placeholder:text-ink/40 focus:border-orange focus:outline-none focus:ring-2 focus:ring-orange/20 disabled:cursor-not-allowed disabled:bg-cream disabled:opacity-70",
            error && "border-red focus:border-red focus:ring-red/15",
            className,
          )}
          {...props}
        />
        {(hint || error) && (
          <p id={hintId} className={cn("text-xs leading-5 text-ink/55", error && "text-red")} role={error ? "alert" : undefined}>
            {error ?? hint}
          </p>
        )}
      </div>
    );
  },
);
Input.displayName = "Input";
