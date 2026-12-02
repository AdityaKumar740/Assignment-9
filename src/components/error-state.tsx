"use client";

import { AlertTriangle, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";

export interface ErrorStateProps {
  error?: Error & { digest?: string };
  retry?: () => void;
}

export function ErrorState({ retry }: ErrorStateProps) {
  return (
    <div className="flex min-h-[420px] items-center justify-center px-5">
      <div className="max-w-md text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-red/10 text-red">
          <AlertTriangle size={26} />
        </div>
        <h2 className="mt-5 font-display text-3xl font-bold text-ink">Something went wrong</h2>
        <p className="mt-3 leading-7 text-ink/60">We could not finish that request. Please try again.</p>
        {retry && (
          <Button className="mt-6" onClick={retry}>
            <RotateCcw size={16} />Try again
          </Button>
        )}
      </div>
    </div>
  );
}
