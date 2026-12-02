"use client";

import { AlertTriangle, ArrowLeft, RotateCcw } from "lucide-react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { MenuItemForm } from "@/components/vendor/menu-item-form";
import { Button, buttonVariants } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "@/components/ui/toast";
import {
  getVendorMenuItem,
  updateVendorMenuItem,
  ApiError,
} from "@/lib/menu-client";
import type { MenuItem } from "@/lib/menu";
import type { MenuItemInput } from "@/lib/menu-input";
import { cn } from "@/lib/utils";

type LoadState = "loading" | "success" | "not-found" | "error";

export function EditMenuItem() {
  const params = useParams<{ id: string }>();
  const id = Array.isArray(params.id) ? params.id[0] : params.id;
  const router = useRouter();

  const [item, setItem] = useState<MenuItem | null>(null);
  const [status, setStatus] = useState<LoadState>("loading");
  const [errorMessage, setErrorMessage] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    if (!id) {
      return;
    }

    const controller = new AbortController();

    async function loadItem() {
      setStatus("loading");
      setErrorMessage("");

      try {
        const payload = await getVendorMenuItem(id, controller.signal);
        setItem(payload.item);
        setStatus("success");
      } catch (error) {
        if (controller.signal.aborted) {
          return;
        }

        if (error instanceof ApiError && error.status === 404) {
          setStatus("not-found");
          return;
        }

        setErrorMessage(
          error instanceof Error ? error.message : "We could not load this menu item.",
        );
        setStatus("error");
      }
    }

    loadItem();

    return () => controller.abort();
  }, [id, reloadKey]);

  async function handleSubmit(input: MenuItemInput) {
    if (!item) {
      return;
    }

    const payload = await updateVendorMenuItem(item.id, input);
    toast.success(
      payload.item.status === "pending"
        ? "Changes saved. This item is now pending review."
        : "Menu item updated.",
    );
    router.push("/dashboard/menu");
    router.refresh();
  }

  if (!id || status === "not-found") {
    return (
      <div className="rounded-card border border-ink/[0.07] bg-white px-6 py-14 text-center shadow-card">
        <h2 className="font-display text-2xl font-bold text-ink">Menu item not found</h2>
        <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-ink/60">
          This item may have been deleted, or it may belong to another vendor account.
        </p>
        <Link href="/dashboard/menu" className={cn(buttonVariants({ size: "sm" }), "mt-6")}>
          <ArrowLeft size={15} />
          Back to My Menu Items
        </Link>
      </div>
    );
  }

  if (status === "loading") {
    return <EditMenuItemSkeleton />;
  }

  if (status === "error" || !item) {
    return (
      <div
        role="alert"
        className="rounded-card border border-red/15 bg-white px-6 py-14 text-center shadow-card"
      >
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-red/10 text-red">
          <AlertTriangle size={25} />
        </span>
        <h2 className="mt-5 font-display text-2xl font-bold text-ink">
          We couldn&apos;t load this item
        </h2>
        <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-ink/60">{errorMessage}</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button type="button" onClick={() => setReloadKey((key) => key + 1)}>
            <RotateCcw size={16} />
            Try again
          </Button>
          <Link href="/dashboard/menu" className={buttonVariants({ variant: "outline" })}>
            <ArrowLeft size={16} />
            Back to My Menu Items
          </Link>
        </div>
      </div>
    );
  }

  return (
    <MenuItemForm
      mode="edit"
      initialItem={item}
      onSubmit={handleSubmit}
      submitLabel="Save changes"
    />
  );
}

function EditMenuItemSkeleton() {
  return (
    <div role="status" aria-label="Loading menu item" className="grid gap-5">
      <span className="sr-only">Loading menu item…</span>
      <Skeleton className="h-20 rounded-2xl" />
      <div className="rounded-card border border-ink/[0.07] bg-white p-6 shadow-card">
        <Skeleton className="h-7 w-40" />
        <div className="mt-5 grid gap-4">
          <Skeleton className="h-16 w-full" />
          <div className="grid gap-4 sm:grid-cols-2">
            <Skeleton className="h-16 w-full" />
            <Skeleton className="h-16 w-full" />
          </div>
          <Skeleton className="h-32 w-full" />
          <Skeleton className="h-16 w-full" />
        </div>
      </div>
      <Skeleton className="h-44 rounded-card" />
      <Skeleton className="h-12 w-48 self-end rounded-full" />
    </div>
  );
}
