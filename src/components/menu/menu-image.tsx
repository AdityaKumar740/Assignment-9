"use client";

import { Pizza } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";

export interface MenuImageProps {
  src: string | null | undefined;
  alt: string;
  sizes?: string;
  eager?: boolean;
  className?: string;
  fallbackClassName?: string;
  iconSize?: number;
}

export function MenuImage({
  src,
  alt,
  sizes = "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw",
  eager = false,
  className,
  fallbackClassName,
  iconSize = 56,
}: MenuImageProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const failed = failedSrc !== null && failedSrc === src;

  if (!src || failed) {
    return (
      <div
        className={cn(
          "flex h-full w-full items-center justify-center bg-[radial-gradient(circle_at_30%_20%,#ffe6bf,transparent_55%),linear-gradient(135deg,#fff8e9,#f2d4a4)]",
          fallbackClassName,
        )}
        aria-label={`${alt} image unavailable`}
        role="img"
      >
        <Pizza size={iconSize} className="text-red/35" strokeWidth={1.4} />
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      loading={eager ? "eager" : "lazy"}
      className={cn("object-cover", className)}
      onError={() => setFailedSrc(src)}
    />
  );
}
