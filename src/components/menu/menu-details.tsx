"use client";

import {
  AlertTriangle,
  ArrowLeft,
  ChefHat,
  Clock3,
  MapPin,
  PackageX,
  RotateCcw,
  ShoppingBag,
  Tag,
} from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { ImageGallery } from "@/components/menu/image-gallery";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";
import { getMenuItem } from "@/lib/menu-client";
import { ApiError } from "@/lib/menu-client";
import { formatMenuPrice, type MenuItem } from "@/lib/menu";
import { cn } from "@/lib/utils";

type LoadState = "loading" | "success" | "not-found" | "error";

export function MenuDetails() {
  const params = useParams<{ id: string }>();
  const id = Array.isArray(params.id) ? params.id[0] : params.id;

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
        const payload = await getMenuItem(id, controller.signal);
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

  if (!id || status === "not-found") {
    return (
      <section className="bg-cream py-16">
        <div className="mx-auto max-w-xl px-5 text-center">
          <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-orange/15 text-red">
            <PackageX size={30} />
          </span>
          <h1 className="mt-6 font-display text-3xl font-bold text-ink">This dish is off the menu</h1>
          <p className="mt-3 text-sm leading-6 text-ink/60">
            It may have been removed, hidden by the vendor, or is waiting for approval. Browse the
            full menu to find another slice.
          </p>
          <Link href="/menu" className={cn(buttonVariants({ size: "lg" }), "mt-7")}>
            <ArrowLeft size={17} />
            Back to the menu
          </Link>
        </div>
      </section>
    );
  }

  if (status === "loading") {
    return <MenuDetailsSkeleton />;
  }

  if (status === "error" || !item) {
    return (
      <section className="bg-cream py-16">
        <div className="mx-auto max-w-xl px-5 text-center">
          <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-red/10 text-red">
            <AlertTriangle size={30} />
          </span>
          <h1 className="mt-6 font-display text-3xl font-bold text-ink">
            We couldn&apos;t load this dish
          </h1>
          <p className="mt-3 text-sm leading-6 text-ink/60">{errorMessage}</p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Button type="button" onClick={() => setReloadKey((key) => key + 1)}>
              <RotateCcw size={16} />
              Try again
            </Button>
            <Link href="/menu" className={buttonVariants({ variant: "outline" })}>
              <ArrowLeft size={16} />
              Back to the menu
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-cream py-8 sm:py-12">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1.5 text-xs font-semibold text-ink/45">
          <Link href="/" className="transition hover:text-red">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <Link href="/menu" className="transition hover:text-red">
            Menu
          </Link>
          <span aria-hidden="true">/</span>
          <span className="truncate text-ink/65">{item.itemName}</span>
        </nav>

        <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-start lg:gap-12">
          <div>
            <ImageGallery key={item.id} images={item.images} itemName={item.itemName} />
            <p className="mt-3 flex items-center gap-1.5 text-xs font-semibold text-ink/45">
              <MapPin size={13} className="text-orange" />
              {item.location}
            </p>
          </div>

          <div className="rounded-card border border-ink/[0.07] bg-white p-5 shadow-card sm:p-7">
            <div className="flex flex-wrap items-center gap-2">
              <Badge>{item.category}</Badge>
              <Badge variant="success" className="gap-1.5">
                <Clock3 size={12} />
                Available today
              </Badge>
            </div>

            <h1 className="mt-4 font-display text-4xl font-bold leading-tight tracking-tight text-ink sm:text-5xl">
              {item.itemName}
            </h1>

            <p className="mt-4 text-base leading-7 text-ink/65">{item.description}</p>

            <div className="mt-6 flex items-end justify-between gap-4 border-y border-ink/[0.07] py-5">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-ink/40">
                  Price
                </p>
                <p className="mt-1 font-display text-4xl font-bold text-red">
                  {formatMenuPrice(item.price)}
                </p>
              </div>
              <p className="pb-1 text-right text-xs font-semibold leading-5 text-ink/45">
                Taxes and delivery
                <br />
                calculated at checkout
              </p>
            </div>

            <dl className="mt-5 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-ink/[0.07] bg-cream p-4">
                <dt className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-ink/40">
                  <ChefHat size={12} className="text-orange" />
                  Kitchen
                </dt>
                <dd className="mt-1.5 truncate text-sm font-bold text-ink">
                  {item.vendor.businessName}
                </dd>
              </div>
              <div className="rounded-2xl border border-ink/[0.07] bg-cream p-4">
                <dt className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-ink/40">
                  <MapPin size={12} className="text-orange" />
                  Location
                </dt>
                <dd className="mt-1.5 truncate text-sm font-bold text-ink">{item.location}</dd>
              </div>
              <div className="rounded-2xl border border-ink/[0.07] bg-cream p-4">
                <dt className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-ink/40">
                  <Tag size={12} className="text-orange" />
                  Category
                </dt>
                <dd className="mt-1.5 truncate text-sm font-bold text-ink">{item.category}</dd>
              </div>
              <div className="rounded-2xl border border-ink/[0.07] bg-cream p-4">
                <dt className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-ink/40">
                  <Clock3 size={12} className="text-orange" />
                  Freshly made
                </dt>
                <dd className="mt-1.5 text-sm font-bold text-ink">Baked to order</dd>
              </div>
            </dl>

            <div className="mt-6 grid gap-2 sm:grid-cols-[1fr_auto]">
              <Button
                type="button"
                size="lg"
                className="w-full"
                onClick={() =>
                  toast.info("Online ordering is coming soon. Your slice is waiting!")
                }
              >
                <ShoppingBag size={18} />
                Order now
              </Button>
              <Link href="/menu" className={cn(buttonVariants({ variant: "outline", size: "lg" }), "w-full sm:w-auto")}>
                <ArrowLeft size={16} />
                Back to menu
              </Link>
            </div>

            <p className="mt-4 text-center text-xs font-semibold text-ink/40">
              Pickup and delivery options are confirmed by the kitchen.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function MenuDetailsSkeleton() {
  return (
    <section className="bg-cream py-8 sm:py-12" aria-busy="true" aria-label="Loading menu item">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="mb-6 h-4 w-56 animate-pulse rounded bg-ink/[0.07]" />
        <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
          <div>
            <div className="aspect-[4/3] animate-pulse rounded-card bg-ink/[0.07]" />
            <div className="mt-3 h-4 w-40 animate-pulse rounded bg-ink/[0.07]" />
          </div>
          <div className="rounded-card border border-ink/[0.07] bg-white p-7 shadow-card">
            <div className="flex gap-2">
              <div className="h-6 w-24 animate-pulse rounded-full bg-ink/[0.07]" />
              <div className="h-6 w-28 animate-pulse rounded-full bg-ink/[0.07]" />
            </div>
            <div className="mt-5 h-11 w-4/5 animate-pulse rounded-lg bg-ink/[0.07]" />
            <div className="mt-5 space-y-2">
              <div className="h-4 w-full animate-pulse rounded bg-ink/[0.07]" />
              <div className="h-4 w-full animate-pulse rounded bg-ink/[0.07]" />
              <div className="h-4 w-3/4 animate-pulse rounded bg-ink/[0.07]" />
            </div>
            <div className="mt-7 h-14 w-32 animate-pulse rounded-lg bg-ink/[0.07]" />
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {Array.from({ length: 4 }, (_, index) => (
                <div key={index} className="h-20 animate-pulse rounded-2xl bg-ink/[0.07]" />
              ))}
            </div>
            <div className="mt-6 h-12 w-full animate-pulse rounded-full bg-ink/[0.07]" />
          </div>
        </div>
      </div>
    </section>
  );
}
