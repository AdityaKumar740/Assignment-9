"use client";

import {
  AlertTriangle,
  ChefHat,
  CheckCircle2,
  Clock3,
  Info,
  LoaderCircle,
  MapPin,
  Pencil,
  Plus,
  RotateCcw,
  Trash2,
  UtensilsCrossed,
  XCircle,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { MenuImage } from "@/components/menu/menu-image";
import {
  ApprovalBadge,
  AvailabilityBadge,
} from "@/components/vendor/status-badges";
import { Button, buttonVariants } from "@/components/ui/button";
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
  deleteVendorMenuItem,
  getVendorMenuItems,
  setVendorMenuItemAvailability,
} from "@/lib/menu-client";
import {
  formatMenuPrice,
  getPrimaryImage,
  type MenuItem,
} from "@/lib/menu";
import { cn } from "@/lib/utils";

type LoadState = "loading" | "success" | "error";
type FilterValue = "all" | "approved" | "pending" | "rejected" | "unavailable";

export function VendorMenuList() {
  const [items, setItems] = useState<MenuItem[]>([]);
  const [status, setStatus] = useState<LoadState>("loading");
  const [errorMessage, setErrorMessage] = useState("");
  const [reloadKey, setReloadKey] = useState(0);
  const [filter, setFilter] = useState<FilterValue>("all");
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<MenuItem | null>(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    async function loadItems() {
      setStatus("loading");
      setErrorMessage("");

      try {
        const payload = await getVendorMenuItems(controller.signal);
        setItems(payload.items);
        setStatus("success");
      } catch (error) {
        if (controller.signal.aborted) {
          return;
        }

        setErrorMessage(
          error instanceof Error ? error.message : "We could not load your menu items.",
        );
        setStatus("error");
      }
    }

    loadItems();

    return () => controller.abort();
  }, [reloadKey]);

  const stats = useMemo(
    () => ({
      total: items.length,
      approved: items.filter((item) => item.status === "approved").length,
      pending: items.filter((item) => item.status === "pending").length,
      unavailable: items.filter((item) => !item.isAvailable).length,
    }),
    [items],
  );

  const filters: Array<{ value: FilterValue; label: string; count: number }> = [
    { value: "all", label: "All items", count: stats.total },
    { value: "approved", label: "Approved", count: stats.approved },
    { value: "pending", label: "Pending", count: stats.pending },
    {
      value: "rejected",
      label: "Changes requested",
      count: items.filter((item) => item.status === "rejected").length,
    },
    { value: "unavailable", label: "Unavailable", count: stats.unavailable },
  ];

  const visibleItems = items.filter((item) => {
    if (filter === "all") return true;
    if (filter === "unavailable") return !item.isAvailable;
    return item.status === filter;
  });

  async function toggleAvailability(item: MenuItem) {
    setUpdatingId(item.id);

    try {
      const payload = await setVendorMenuItemAvailability(item.id, !item.isAvailable);
      setItems((current) =>
        current.map((entry) => (entry.id === item.id ? payload.item : entry)),
      );
      toast.success(
        payload.item.isAvailable
          ? `${payload.item.itemName} is now available.`
          : `${payload.item.itemName} is now hidden from ordering.`,
      );
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Availability could not be updated.",
      );
    } finally {
      setUpdatingId(null);
    }
  }

  async function handleDelete() {
    if (!deleteTarget) {
      return;
    }

    setDeleting(true);

    try {
      await deleteVendorMenuItem(deleteTarget.id);
      setItems((current) => current.filter((item) => item.id !== deleteTarget.id));
      toast.success(`${deleteTarget.itemName} was deleted.`);
      setDeleteTarget(null);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "The item could not be deleted.");
    } finally {
      setDeleting(false);
    }
  }

  if (status === "loading") {
    return <VendorMenuSkeleton />;
  }

  if (status === "error") {
    return (
      <div
        role="alert"
        className="flex min-h-72 flex-col items-center justify-center rounded-card border border-red/15 bg-white px-6 py-12 text-center"
      >
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-red/10 text-red">
          <AlertTriangle size={25} />
        </span>
        <h2 className="mt-5 font-display text-2xl font-bold text-ink">
          We couldn&apos;t load your menu
        </h2>
        <p className="mt-2 max-w-md text-sm leading-6 text-ink/60">{errorMessage}</p>
        <Button className="mt-6" type="button" onClick={() => setReloadKey((key) => key + 1)}>
          <RotateCcw size={16} />
          Try again
        </Button>
      </div>
    );
  }

  return (
    <div>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total items" value={stats.total} icon={UtensilsCrossed} tone="neutral" />
        <StatCard label="Approved" value={stats.approved} icon={CheckCircle2} tone="green" />
        <StatCard label="Pending review" value={stats.pending} icon={Clock3} tone="orange" />
        <StatCard label="Unavailable" value={stats.unavailable} icon={XCircle} tone="muted" />
      </div>

      <div className="mt-5 flex gap-3 rounded-2xl border border-ink/[0.07] bg-white p-4 text-sm text-ink/60 shadow-card">
        <Info size={18} className="mt-0.5 shrink-0 text-orange" />
        <p className="leading-6">
          Only <strong className="text-ink">approved</strong> items with availability turned on
          appear on the public menu. New items and edits to approved items go to{" "}
          <strong className="text-ink">pending review</strong>.
        </p>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5" aria-label="Filter menu items">
          {filters.map((option) => (
            <button
              key={option.value}
              type="button"
              aria-pressed={filter === option.value}
              onClick={() => setFilter(option.value)}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-bold transition",
                filter === option.value
                  ? "border-red/20 bg-red/10 text-red"
                  : "border-ink/10 bg-white text-ink/55 hover:border-orange/40 hover:text-ink",
              )}
            >
              {option.label}
              <span
                className={cn(
                  "rounded-full px-1.5 py-0.5 text-[10px]",
                  filter === option.value ? "bg-red/15" : "bg-ink/[0.06]",
                )}
              >
                {option.count}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4" aria-live="polite">
        {items.length === 0 ? (
          <EmptyState
            icon={UtensilsCrossed}
            title="Your menu is empty"
            description="Add your first dish to start building your public menu. New items are reviewed by PizzaHub before they go live."
            action={
              <Link href="/dashboard/menu/new" className={buttonVariants({ size: "sm" })}>
                <Plus size={15} />
                Add your first item
              </Link>
            }
          />
        ) : visibleItems.length === 0 ? (
          <EmptyState
            icon={UtensilsCrossed}
            title="No items in this view"
            description="There are no menu items matching this approval or availability filter right now."
            action={
              <Button type="button" size="sm" onClick={() => setFilter("all")}>
                Show all items
              </Button>
            }
          />
        ) : (
          <div className="grid gap-4">
            {visibleItems.map((item) => (
              <article
                key={item.id}
                className="rounded-card border border-ink/[0.07] bg-white p-4 shadow-card sm:p-5"
              >
                <div className="flex flex-col gap-4 sm:flex-row">
                  <div className="relative h-40 w-full shrink-0 overflow-hidden rounded-xl bg-cream sm:h-28 sm:w-32">
                    <MenuImage
                      src={getPrimaryImage(item)}
                      alt={item.itemName}
                      sizes="128px"
                      iconSize={34}
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h3 className="truncate font-display text-xl font-bold text-ink">
                          {item.itemName}
                        </h3>
                        <p className="mt-1 text-xs font-semibold text-ink/50">
                          {item.category} · {formatMenuPrice(item.price)}
                        </p>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        <ApprovalBadge status={item.status} />
                        <AvailabilityBadge isAvailable={item.isAvailable} />
                      </div>
                    </div>

                    <p className="mt-2 line-clamp-2 text-sm leading-6 text-ink/60">
                      {item.description}
                    </p>

                    <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-semibold text-ink/50">
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin size={13} className="text-orange" />
                        {item.location}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <ChefHat size={13} className="text-orange" />
                        {item.vendor.businessName}
                      </span>
                    </div>

                    {item.status === "rejected" && item.rejectionReason && (
                      <p className="mt-3 rounded-xl border border-red/15 bg-red/[0.05] px-3 py-2 text-xs leading-5 text-red">
                        Admin note: {item.rejectionReason}
                      </p>
                    )}

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-ink/[0.07] pt-4">
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          role="switch"
                          aria-checked={item.isAvailable}
                          aria-label={`Mark ${item.itemName} ${
                            item.isAvailable ? "unavailable" : "available"
                          }`}
                          onClick={() => toggleAvailability(item)}
                          disabled={updatingId === item.id}
                          className={cn(
                            "relative h-6 w-11 shrink-0 rounded-full transition-colors disabled:cursor-not-allowed disabled:opacity-60",
                            item.isAvailable ? "bg-[#3c8052]" : "bg-ink/20",
                          )}
                        >
                          <span
                            className={cn(
                              "absolute top-0.5 h-5 w-5 rounded-full bg-white shadow-sm transition-all",
                              item.isAvailable ? "left-[22px]" : "left-0.5",
                            )}
                          />
                        </button>
                        <span className="text-xs font-semibold text-ink/55">
                          {updatingId === item.id
                            ? "Updating…"
                            : item.isAvailable
                              ? "Available for ordering"
                              : "Hidden from ordering"}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        {item.status === "approved" && item.isAvailable && (
                          <Link
                            href={`/menu/${encodeURIComponent(item.id)}`}
                            className={cn(buttonVariants({ variant: "ghost", size: "sm" }), "text-ink/60")}
                          >
                            View public page
                          </Link>
                        )}
                        <Link
                          href={`/dashboard/menu/${encodeURIComponent(item.id)}/edit`}
                          className={buttonVariants({ variant: "outline", size: "sm" })}
                        >
                          <Pencil size={14} />
                          Edit
                        </Link>
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          className="text-red hover:bg-red/[0.06] hover:text-red-dark"
                          onClick={() => setDeleteTarget(item)}
                        >
                          <Trash2 size={14} />
                          Delete
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      <Dialog
        open={deleteTarget !== null}
        onOpenChange={(open) => {
          if (!open && !deleting) {
            setDeleteTarget(null);
          }
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete menu item?</DialogTitle>
            <DialogDescription>
              <strong className="text-ink">{deleteTarget?.itemName}</strong> will be removed from
              your menu. This cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => setDeleteTarget(null)}
              disabled={deleting}
            >
              Cancel
            </Button>
            <Button
              type="button"
              variant="destructive"
              onClick={handleDelete}
              disabled={deleting}
            >
              {deleting && <LoaderCircle size={15} className="animate-spin" />}
              Delete item
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function StatCard({
  label,
  value,
  icon: Icon,
  tone,
}: {
  label: string;
  value: number;
  icon: typeof CheckCircle2;
  tone: "neutral" | "green" | "orange" | "muted";
}) {
  const toneClasses = {
    neutral: "bg-ink/[0.05] text-ink/60",
    green: "bg-[#3c8052]/10 text-[#28633c]",
    orange: "bg-orange/15 text-[#8a4a12]",
    muted: "bg-ink/[0.04] text-ink/40",
  }[tone];

  return (
    <div className="flex items-center gap-3 rounded-2xl border border-ink/[0.07] bg-white p-4 shadow-card">
      <span className={cn("flex h-10 w-10 items-center justify-center rounded-xl", toneClasses)}>
        <Icon size={18} />
      </span>
      <div>
        <p className="text-2xl font-bold leading-none text-ink">{value}</p>
        <p className="mt-1 text-xs font-semibold text-ink/50">{label}</p>
      </div>
    </div>
  );
}

function VendorMenuSkeleton() {
  return (
    <div role="status" aria-label="Loading your menu items">
      <span className="sr-only">Loading your menu items…</span>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }, (_, index) => (
          <Skeleton key={index} className="h-[76px] rounded-2xl" />
        ))}
      </div>
      <Skeleton className="mt-5 h-[74px] rounded-2xl" />
      <div className="mt-6 flex gap-2">
        {Array.from({ length: 5 }, (_, index) => (
          <Skeleton key={index} className="h-8 w-24 rounded-full" />
        ))}
      </div>
      <div className="mt-4 grid gap-4">
        {Array.from({ length: 3 }, (_, index) => (
          <div key={index} className="rounded-card border border-ink/[0.07] bg-white p-5 shadow-card">
            <div className="flex gap-4">
              <Skeleton className="h-28 w-32 shrink-0 rounded-xl" />
              <div className="flex-1 space-y-3">
                <Skeleton className="h-6 w-1/3" />
                <Skeleton className="h-4 w-2/3" />
                <Skeleton className="h-4 w-1/2" />
                <Skeleton className="h-9 w-full" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
