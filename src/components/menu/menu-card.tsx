import { ArrowUpRight, ChefHat, MapPin } from "lucide-react";
import Link from "next/link";
import { MenuImage } from "@/components/menu/menu-image";
import { Card } from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";
import {
  formatMenuPrice,
  getPrimaryImage,
  type MenuItem,
} from "@/lib/menu";
import { cn } from "@/lib/utils";

export function MenuCard({ item }: { item: MenuItem }) {
  return (
    <article className="h-full">
      <Card className="group flex h-full flex-col overflow-hidden border-ink/[0.07] p-0 transition-shadow duration-300 hover:shadow-[0_24px_54px_rgba(72,46,27,0.16)]">
        <div className="relative aspect-[4/3] overflow-hidden bg-cream">
          <MenuImage
            src={getPrimaryImage(item)}
            alt={item.itemName}
            className="transition-transform duration-700 ease-out group-hover:scale-[1.045]"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/55 via-ink/0 to-ink/0" />
          <span
            title={item.category}
            className="absolute left-3 top-3 max-w-[calc(100%-5.5rem)] rounded-full bg-white/95 px-3 py-1 text-[9px] font-bold uppercase leading-tight tracking-[0.1em] text-red shadow-sm backdrop-blur"
          >
            {item.category}
          </span>
          <span className="absolute right-3 top-3 rounded-full bg-ink/85 px-3 py-1 text-xs font-bold text-white shadow-sm backdrop-blur">
            {formatMenuPrice(item.price)}
          </span>
          <div className="absolute bottom-3 left-3 flex max-w-[calc(100%-1.5rem)] items-center gap-1.5 text-xs font-semibold text-white drop-shadow">
            <MapPin size={13} className="shrink-0" />
            <span className="truncate">{item.location}</span>
          </div>
        </div>

        <div className="flex flex-1 flex-col p-5">
          <h3 className="font-display text-xl font-bold tracking-tight text-ink">
            {item.itemName}
          </h3>
          <p className="mt-2 line-clamp-2 text-sm leading-6 text-ink/60">{item.description}</p>

          <div className="mt-4 flex items-center gap-2 text-xs font-semibold text-ink/55">
            <ChefHat size={14} className="shrink-0 text-orange" />
            <span className="truncate">{item.vendor.businessName}</span>
          </div>

          <div className="mt-auto border-t border-ink/[0.07] pt-4">
            <Link
              href={`/menu/${encodeURIComponent(item.id)}`}
              className={cn(
                buttonVariants({ variant: "outline", size: "sm" }),
                "mt-5 w-full justify-between",
              )}
            >
              View Details
              <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
      </Card>
    </article>
  );
}

export function MenuCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-card border border-ink/[0.07] bg-white shadow-card">
      <div className="aspect-[4/3] animate-pulse bg-ink/[0.07]" />
      <div className="space-y-3 p-5">
        <div className="h-6 w-2/3 animate-pulse rounded-lg bg-ink/[0.07]" />
        <div className="h-4 w-full animate-pulse rounded-lg bg-ink/[0.07]" />
        <div className="h-4 w-4/5 animate-pulse rounded-lg bg-ink/[0.07]" />
        <div className="h-4 w-1/2 animate-pulse rounded-lg bg-ink/[0.07]" />
        <div className="mt-5 h-9 w-full animate-pulse rounded-full bg-ink/[0.07]" />
      </div>
    </div>
  );
}
