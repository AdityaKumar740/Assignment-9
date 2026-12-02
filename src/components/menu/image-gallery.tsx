"use client";

import { ChevronLeft, ChevronRight, ImageOff } from "lucide-react";
import { useMemo, useState } from "react";
import { MenuImage } from "@/components/menu/menu-image";
import { cn } from "@/lib/utils";

export function ImageGallery({
  images,
  itemName,
}: {
  images: string[];
  itemName: string;
}) {
  const validImages = useMemo(
    () => images.filter((image) => typeof image === "string" && image.trim().length > 0),
    [images],
  );
  const [activeIndex, setActiveIndex] = useState(0);

  if (validImages.length === 0) {
    return (
      <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-card border border-ink/[0.07] bg-cream">
        <div className="text-center text-ink/45">
          <ImageOff size={38} className="mx-auto" />
          <p className="mt-3 text-sm font-bold">No photos yet</p>
        </div>
      </div>
    );
  }

  const activeImage = validImages[activeIndex] ?? validImages[0];

  function goTo(index: number) {
    setActiveIndex((index + validImages.length) % validImages.length);
  }

  return (
    <div className="space-y-3">
      <div className="group relative aspect-[4/3] overflow-hidden rounded-card border border-ink/[0.07] bg-cream">
        <MenuImage
          key={activeImage}
          src={activeImage}
          alt={`${itemName} photo ${activeIndex + 1}`}
          eager
          sizes="(max-width: 1024px) 100vw, 620px"
          iconSize={64}
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/25 via-transparent to-transparent" />

        {validImages.length > 1 && (
          <>
            <button
              type="button"
              onClick={() => goTo(activeIndex - 1)}
              className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-ink shadow-md backdrop-blur transition hover:bg-white"
              aria-label="Previous photo"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              type="button"
              onClick={() => goTo(activeIndex + 1)}
              className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-ink shadow-md backdrop-blur transition hover:bg-white"
              aria-label="Next photo"
            >
              <ChevronRight size={20} />
            </button>
          </>
        )}

        <span className="absolute bottom-3 right-3 rounded-full bg-ink/80 px-2.5 py-1 text-xs font-bold text-white backdrop-blur">
          {activeIndex + 1} / {validImages.length}
        </span>
      </div>

      {validImages.length > 1 && (
        <div className="grid grid-cols-4 gap-3">
          {validImages.map((image, index) => (
            <button
              key={`${image}-${index}`}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`Show photo ${index + 1}`}
              aria-pressed={index === activeIndex}
              className={cn(
                "relative aspect-square overflow-hidden rounded-xl border-2 bg-cream transition",
                index === activeIndex
                  ? "border-red ring-2 ring-red/15"
                  : "border-transparent opacity-75 hover:opacity-100",
              )}
            >
              <MenuImage
                src={image}
                alt={`${itemName} thumbnail ${index + 1}`}
                sizes="120px"
                iconSize={24}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
