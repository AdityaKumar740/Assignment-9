"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  AlertTriangle,
  ArrowRight,
  ArrowUpRight,
  ChefHat,
  MapPin,
  Pizza,
  RotateCcw,
  X,
} from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Reveal } from "@/components/motion/reveal";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { EmptyState } from "@/components/ui/empty-state";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "@/components/ui/toast";
import {
  formatMenuPrice,
  getPrimaryImage,
  type MenuItem,
  type MenuItemsResponse,
} from "@/lib/menu";

type LoadState = "loading" | "success" | "error";

function MenuImage({
  item,
  eager = false,
  sizes = "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw",
}: {
  item: MenuItem;
  eager?: boolean;
  sizes?: string;
}) {
  const [imageFailed, setImageFailed] = useState(false);
  const src = getPrimaryImage(item);

  if (!src || imageFailed) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-[radial-gradient(circle_at_30%_20%,#ffe6bf,transparent_55%),linear-gradient(135deg,#fff8e9,#f2d4a4)]">
        <Pizza size={64} className="text-red/35" strokeWidth={1.4} />
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={item.itemName}
      fill
      sizes={sizes}
      loading={eager ? "eager" : "lazy"}
      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]"
      onError={() => setImageFailed(true)}
    />
  );
}

function MenuCard({
  item,
  index,
  onViewDetails,
}: {
  item: MenuItem;
  index: number;
  onViewDetails: (item: MenuItem) => void;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.article
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      whileHover={reduceMotion ? undefined : { y: -6 }}
      className="h-full"
    >
      <Card className="group flex h-full flex-col overflow-hidden border-ink/[0.07] p-0 transition-shadow duration-300 hover:shadow-[0_24px_54px_rgba(72,46,27,0.16)]">
        <div className="relative aspect-[4/3] overflow-hidden bg-cream">
          <MenuImage item={item} eager={index < 3} />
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
          <div className="absolute bottom-3 left-3 flex items-center gap-1.5 text-xs font-semibold text-white drop-shadow">
            <MapPin size={13} />
            {item.location}
          </div>
        </div>

        <div className="flex flex-1 flex-col p-5">
          <h3 className="font-display text-xl font-bold tracking-tight text-ink">{item.itemName}</h3>
          <p className="mt-2 line-clamp-2 text-sm leading-6 text-ink/60">{item.description}</p>

          <div className="mt-4 flex items-center gap-2 text-xs font-semibold text-ink/55">
            <ChefHat size={14} className="shrink-0 text-orange" />
            <span className="truncate">{item.vendor.businessName}</span>
          </div>

          <div className="mt-5 border-t border-ink/[0.07] pt-4">
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="w-full justify-between"
              onClick={() => onViewDetails(item)}
            >
              View Details
              <ArrowUpRight size={15} />
            </Button>
          </div>
        </div>
      </Card>
    </motion.article>
  );
}

function MenuSkeleton() {
  return (
    <div className="overflow-hidden rounded-card border border-ink/[0.07] bg-white shadow-card">
      <Skeleton className="aspect-[4/3] w-full rounded-none" />
      <div className="space-y-3 p-5">
        <Skeleton className="h-6 w-2/3" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-4/5" />
        <Skeleton className="h-4 w-1/2" />
        <Skeleton className="mt-5 h-9 w-full rounded-full" />
      </div>
    </div>
  );
}

export function FeaturedMenu({
  activeCategory,
  onClearCategory,
}: {
  activeCategory?: string | null;
  onClearCategory?: () => void;
}) {
  const [items, setItems] = useState<MenuItem[]>([]);
  const [total, setTotal] = useState(0);
  const [status, setStatus] = useState<LoadState>("loading");
  const [errorMessage, setErrorMessage] = useState("");
  const [reloadKey, setReloadKey] = useState(0);
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadMenu() {
      setStatus("loading");
      setErrorMessage("");

      try {
        const params = new URLSearchParams({ limit: "6" });
        if (activeCategory) {
          params.set("category", activeCategory);
        }

        const response = await fetch(`/api/menu-items?${params.toString()}`, {
          cache: "no-store",
          signal: controller.signal,
        });

        const payload = (await response.json().catch(() => null)) as
          | (Partial<MenuItemsResponse> & { message?: string })
          | null;

        if (!response.ok) {
          throw new Error(payload?.message || "We couldn't load the featured menu.");
        }
        if (!payload || !Array.isArray(payload.items)) {
          throw new Error("The menu response was not in the expected format.");
        }

        setItems(payload.items);
        setTotal(typeof payload.total === "number" ? payload.total : payload.items.length);
        setStatus("success");
      } catch (error) {
        if (controller.signal.aborted) {
          return;
        }

        setErrorMessage(
          error instanceof Error ? error.message : "We couldn't load the featured menu.",
        );
        setStatus("error");
      }
    }

    loadMenu();

    return () => controller.abort();
  }, [reloadKey, activeCategory]);

  return (
    <section id="menu" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="mb-2 text-sm font-bold uppercase tracking-[0.18em] text-red">
              {activeCategory ? "Category spotlight" : "Featured menu"}
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-[42px]">
              {activeCategory ?? "Fresh from our partner kitchens"}
            </h2>
            <p className="mt-3 text-base leading-7 text-ink/60">
              {activeCategory
                ? `Hand-picked dishes from our ${activeCategory} menu. Every order is baked fresh and ready to travel.`
                : "Hand-picked slices and sides from local pizza makers. Every order is baked fresh and ready to travel."}
            </p>
          </div>
          <div className="flex shrink-0 flex-col items-start gap-2 sm:items-end">
            <a
              href="#categories"
              className="group inline-flex items-center gap-1.5 text-sm font-bold text-red transition-colors hover:text-red-dark"
            >
              See all categories
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </a>
            {status === "success" && total > 0 && (
              <span className="text-xs font-semibold text-ink/40">
                Showing {items.length} of {total}{" "}
                {activeCategory ? "dishes in this category" : "available dishes"}
              </span>
            )}
          </div>
        </Reveal>

        {activeCategory && (
          <div className="mb-6 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-red/15 bg-red/[0.06] px-3.5 py-1.5 text-xs font-bold text-red">
              Filtered by {activeCategory}
            </span>
            <button
              type="button"
              onClick={onClearCategory}
              className="inline-flex items-center gap-1.5 rounded-full border border-ink/10 bg-white px-3 py-1.5 text-xs font-bold text-ink/60 transition-colors hover:border-red/25 hover:text-red"
            >
              <X size={13} />
              Clear filter
            </button>
          </div>
        )}

        <div aria-live="polite">
          {status === "loading" && (
            <div role="status" aria-label="Loading featured menu">
              <span className="sr-only">Loading featured menu…</span>
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {Array.from({ length: 6 }, (_, index) => (
                  <MenuSkeleton key={index} />
                ))}
              </div>
            </div>
          )}

          {status === "error" && (
            <div
              role="alert"
              className="flex min-h-64 flex-col items-center justify-center rounded-card border border-red/15 bg-cream px-6 py-12 text-center"
            >
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-red/10 text-red">
                <AlertTriangle size={25} />
              </span>
              <h3 className="mt-5 font-display text-2xl font-bold text-ink">
                We couldn&apos;t load the menu
              </h3>
              <p className="mt-2 max-w-md text-sm leading-6 text-ink/60">{errorMessage}</p>
              <Button className="mt-6" type="button" onClick={() => setReloadKey((key) => key + 1)}>
                <RotateCcw size={16} />
                Try again
              </Button>
            </div>
          )}

          {status === "success" && items.length === 0 && (
            <EmptyState
              icon={Pizza}
              title={activeCategory ? "No dishes in this category yet" : "The oven is still warming up"}
              description={
                activeCategory
                  ? "There are no approved dishes in this category right now. Try another category or view everything on the menu."
                  : "Our partner kitchens haven't published any dishes yet. Check back soon, or browse the categories to see what's coming."
              }
              action={
                activeCategory ? (
                  <Button type="button" size="sm" onClick={onClearCategory}>
                    View all dishes
                  </Button>
                ) : (
                  <a href="#categories" className={buttonVariants({ size: "sm" })}>
                    Browse categories
                  </a>
                )
              }
            />
          )}

          {status === "success" && items.length > 0 && (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {items.map((item, index) => (
                <MenuCard
                  key={item.id}
                  item={item}
                  index={index}
                  onViewDetails={setSelectedItem}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      <Dialog
        open={selectedItem !== null}
        onOpenChange={(open) => {
          if (!open) {
            setSelectedItem(null);
          }
        }}
      >
        <DialogContent className="max-h-[90vh] max-w-2xl overflow-y-auto">
          <AnimatePresence mode="wait">
            {selectedItem && (
              <motion.div
                key={selectedItem.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="space-y-4"
              >
                <div className="group relative aspect-[16/9] overflow-hidden rounded-xl bg-cream">
                  <MenuImage
                    item={selectedItem}
                    eager
                    sizes="(max-width: 768px) 100vw, 640px"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/45 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 flex items-center gap-1.5 text-xs font-semibold text-white">
                    <MapPin size={13} />
                    {selectedItem.location}
                  </div>
                </div>

                <DialogHeader>
                  <Badge className="w-fit">{selectedItem.category}</Badge>
                  <DialogTitle>{selectedItem.itemName}</DialogTitle>
                  <DialogDescription>{selectedItem.description}</DialogDescription>
                </DialogHeader>

                <div className="grid gap-3 sm:grid-cols-3">
                  <div className="rounded-xl border border-ink/[0.07] bg-cream p-3">
                    <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-ink/40">
                      Price
                    </p>
                    <p className="mt-1 text-base font-bold text-red">
                      {formatMenuPrice(selectedItem.price)}
                    </p>
                  </div>
                  <div className="rounded-xl border border-ink/[0.07] bg-cream p-3">
                    <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-ink/40">
                      Kitchen
                    </p>
                    <p className="mt-1 truncate text-sm font-bold text-ink">
                      {selectedItem.vendor.businessName}
                    </p>
                  </div>
                  <div className="rounded-xl border border-ink/[0.07] bg-cream p-3">
                    <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-ink/40">
                      Location
                    </p>
                    <p className="mt-1 truncate text-sm font-bold text-ink">
                      {selectedItem.location}
                    </p>
                  </div>
                </div>

                <DialogFooter>
                  <Button type="button" variant="outline" onClick={() => setSelectedItem(null)}>
                    Close
                  </Button>
                  <Button
                    type="button"
                    onClick={() => {
                      setSelectedItem(null);
                      toast.info("Online ordering is coming soon. Your slice is waiting!");
                    }}
                  >
                    Start order
                    <ArrowUpRight size={16} />
                  </Button>
                </DialogFooter>
              </motion.div>
            )}
          </AnimatePresence>
        </DialogContent>
      </Dialog>
    </section>
  );
}
