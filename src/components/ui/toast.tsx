"use client";

import { Toaster as SonnerToaster, toast } from "sonner";

export { toast };

export function Toaster() {
  return (
    <SonnerToaster
      position="top-right"
      closeButton
      toastOptions={{
        classNames: {
          toast: "border border-ink/10 bg-white font-sans text-ink shadow-popover",
          title: "font-bold text-ink",
          description: "text-ink/60",
          success: "border-[#3c8052]/25",
          error: "border-red/25",
        },
      }}
    />
  );
}
