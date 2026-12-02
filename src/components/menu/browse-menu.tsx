"use client";

import {
  AlertTriangle,
  ChefHat,
  MapPin,
  RotateCcw,
  Search,
  SearchX,
  SlidersHorizontal,
  Sparkles,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { MenuCard, MenuCardSkeleton } from "@/components/menu/menu-card";
import { Pagination } from "@/components/menu/pagination";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { getMenuItems } from "@/lib/menu-client";
import {
  MENU_CATEGORIES,
  MENU_PAGE_SIZE,
  MENU_SORT_OPTIONS,
  type MenuItem,
  type MenuSort,
} from "@/lib/menu";
import { cn } from "@/lib/utils";

type LoadState = "loading" | "success" | "error";

const ALL = "all";

export function BrowseMenu() {
  const [searchInput, setSearchInput] = useState("");
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState(ALL);
  const [location, setLocation] = useState(ALL);
  const [sort, setSort] = useState<MenuSort>("newest");
  const [page, setPage] = useState(1);

  const [items, setItems] = useState<MenuItem[]>([]);
  const [locations, setLocations] = useState<string[]>([]);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [status, setStatus] = useState<LoadState>("loading");
  const [errorMessage, setErrorMessage] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  const resultsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const nextQuery = searchInput.trim();

    if (nextQuery === query) {
      return;
    }

    const timeout = window.setTimeout(() => {
      setQuery(nextQuery);
      setPage(1);
    }, 320);

    return () => window.clearTimeout(timeout);
  }, [searchInput, query]);

  useEffect(() => {
    const controller = new AbortController();

    async function loadMenu() {
      setStatus("loading");
      setErrorMessage("");

      try {
        const payload = await getMenuItems(
          {
            q: query || undefined,
            category: category === ALL ? undefined : category,
            location: location === ALL ? undefined : location,
            sort,
            page,
            limit: MENU_PAGE_SIZE,
          },
          controller.signal,
        );

        setItems(payload.items);
        setTotal(payload.total);
        setTotalPages(payload.totalPages);
        setLocations(payload.locations);
        setStatus("success");
      } catch (error) {
        if (controller.signal.aborted) {
          return;
        }

        setErrorMessage(
          error instanceof Error ? error.message : "We could not load the menu right now.",
        );
        setStatus("error");
      }
    }

    loadMenu();

    return () => controller.abort();
  }, [query, category, location, sort, page, reloadKey]);

  const hasFilters =
    query.length > 0 || category !== ALL || location !== ALL || sort !== "newest";

  function clearFilters() {
    setSearchInput("");
    setQuery("");
    setCategory(ALL);
    setLocation(ALL);
    setSort("newest");
    setPage(1);
  }

  function clearSearch() {
    setSearchInput("");
    setQuery("");
    setPage(1);
  }

  function changePage(nextPage: number) {
    setPage(nextPage);
    window.requestAnimationFrame(() => {
      resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  const startItem = total === 0 ? 0 : (page - 1) * MENU_PAGE_SIZE + 1;
  const endItem = Math.min(page * MENU_PAGE_SIZE, total);

  return (
    <section className="bg-cream py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="max-w-3xl">
          <p className="mb-2 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.18em] text-red">
            <Sparkles size={15} className="text-orange" />
            Browse the menu
          </p>
          <h1 className="font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl">
            Find your next favorite slice
          </h1>
          <p className="mt-3 text-base leading-7 text-ink/60">
            Search dishes from local pizza kitchens, filter by category or neighborhood, and sort
            by price. Every item shown is approved and available today.
          </p>
        </div>

        <div className="mt-8 rounded-card border border-ink/[0.08] bg-white p-4 shadow-card sm:p-5">
          <div className="grid gap-3 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
            <div>
              <label htmlFor="menu-search" className="mb-1.5 block text-xs font-bold uppercase tracking-[0.12em] text-ink/45">
                Search dishes
              </label>
              <div className="relative">
                <Search
                  size={17}
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink/40"
                />
                <input
                  id="menu-search"
                  type="search"
                  value={searchInput}
                  onChange={(event) => setSearchInput(event.target.value)}
                  placeholder="Search by item name…"
                  className="h-11 w-full rounded-xl border border-ink/15 bg-white pl-10 pr-9 text-sm text-ink shadow-sm outline-none transition placeholder:text-ink/40 focus:border-orange focus:ring-2 focus:ring-orange/20"
                />
                {searchInput && (
                  <button
                    type="button"
                    onClick={clearSearch}
                    className="absolute right-2.5 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-ink/40 transition hover:bg-cream hover:text-ink"
                    aria-label="Clear search"
                  >
                    <X size={15} />
                  </button>
                )}
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-[0.12em] text-ink/45">
                Category
              </label>
              <Select
                value={category}
                onValueChange={(value) => {
                  setCategory(value);
                  setPage(1);
                }}
              >
                <SelectTrigger aria-label="Filter by category">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value={ALL}>All categories</SelectItem>
                  {MENU_CATEGORIES.map((option) => (
                    <SelectItem key={option.name} value={option.name}>
                      {option.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-[0.12em] text-ink/45">
                Location
              </label>
              <Select
                value={location}
                onValueChange={(value) => {
                  setLocation(value);
                  setPage(1);
                }}
              >
                <SelectTrigger aria-label="Filter by location">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value={ALL}>All locations</SelectItem>
                  {locations.map((option) => (
                    <SelectItem key={option} value={option}>
                      {option}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-[0.12em] text-ink/45">
                Sort by
              </label>
              <Select
                value={sort}
                onValueChange={(value) => {
                  if (MENU_SORT_OPTIONS.some((option) => option.value === value)) {
                    setSort(value as MenuSort);
                    setPage(1);
                  }
                }}
              >
                <SelectTrigger aria-label="Sort menu items">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {MENU_SORT_OPTIONS.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-ink/[0.07] pt-4">
            <span className="mr-1 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.1em] text-ink/40">
              <SlidersHorizontal size={13} />
              Active filters
            </span>

            {!hasFilters && (
              <span className="text-xs font-semibold text-ink/45">
                Showing every approved, available dish
              </span>
            )}

            {query && (
              <FilterChip label={`Search: ${query}`} onRemove={clearSearch} />
            )}
            {category !== ALL && (
              <FilterChip
                label={category}
                onRemove={() => {
                  setCategory(ALL);
                  setPage(1);
                }}
              />
            )}
            {location !== ALL && (
              <FilterChip
                label={location}
                onRemove={() => {
                  setLocation(ALL);
                  setPage(1);
                }}
              />
            )}
            {sort !== "newest" && (
              <FilterChip
                label={MENU_SORT_OPTIONS.find((option) => option.value === sort)?.label ?? sort}
                onRemove={() => {
                  setSort("newest");
                  setPage(1);
                }}
              />
            )}

            {hasFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="ml-auto inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-bold text-red transition hover:bg-red/[0.06]"
              >
                <RotateCcw size={12} />
                Clear all
              </button>
            )}
          </div>
        </div>

        <div ref={resultsRef} className="scroll-mt-28">
          <div className="mt-8 flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm font-semibold text-ink/55" aria-live="polite">
              {status === "success" && total > 0
                ? `Showing ${startItem}–${endItem} of ${total} dishes`
                : status === "success"
                  ? "No dishes found"
                  : status === "loading"
                    ? "Loading dishes…"
                    : "Menu unavailable"}
            </p>
            {status === "success" && total > 0 && (
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink/40">
                <ChefHat size={13} className="text-orange" />
                {locations.length} neighborhood{locations.length === 1 ? "" : "s"} serving
              </p>
            )}
          </div>

          <div className="mt-5" aria-live="polite">
            {status === "loading" && (
              <div role="status" aria-label="Loading menu">
                <span className="sr-only">Loading menu items…</span>
                <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                  {Array.from({ length: MENU_PAGE_SIZE }, (_, index) => (
                    <MenuCardSkeleton key={index} />
                  ))}
                </div>
              </div>
            )}

            {status === "error" && (
              <div
                role="alert"
                className="flex min-h-64 flex-col items-center justify-center rounded-card border border-red/15 bg-white px-6 py-12 text-center"
              >
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-red/10 text-red">
                  <AlertTriangle size={25} />
                </span>
                <h2 className="mt-5 font-display text-2xl font-bold text-ink">
                  We couldn&apos;t load the menu
                </h2>
                <p className="mt-2 max-w-md text-sm leading-6 text-ink/60">{errorMessage}</p>
                <Button className="mt-6" type="button" onClick={() => setReloadKey((key) => key + 1)}>
                  <RotateCcw size={16} />
                  Try again
                </Button>
              </div>
            )}

            {status === "success" && items.length === 0 && (
              <EmptyState
                icon={SearchX}
                title={hasFilters ? "No dishes match those filters" : "The menu is still warming up"}
                description={
                  hasFilters
                    ? "Try a different search, category, or location. You can also clear every filter to see the full menu."
                    : "Our partner kitchens haven't published any approved dishes yet. Check back soon."
                }
                action={
                  hasFilters ? (
                    <Button type="button" size="sm" onClick={clearFilters}>
                      <RotateCcw size={14} />
                      Clear filters
                    </Button>
                  ) : (
                    <Button type="button" size="sm" onClick={() => setReloadKey((key) => key + 1)}>
                      <RotateCcw size={14} />
                      Refresh menu
                    </Button>
                  )
                }
              />
            )}

            {status === "success" && items.length > 0 && (
              <>
                <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                  {items.map((item) => (
                    <MenuCard key={item.id} item={item} />
                  ))}
                </div>

                <Pagination
                  page={page}
                  totalPages={totalPages}
                  onPageChange={changePage}
                />
              </>
            )}
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-semibold text-ink/45">
          <span className="inline-flex items-center gap-1.5">
            <MapPin size={13} className="text-orange" />
            Local kitchens only
          </span>
          <span className="inline-flex items-center gap-1.5">
            <ChefHat size={13} className="text-orange" />
            Vendor-approved dishes
          </span>
        </div>
      </div>
    </section>
  );
}

function FilterChip({ label, onRemove }: { label: string; onRemove: () => void }) {
  return (
    <span className="inline-flex max-w-full items-center gap-1.5 rounded-full border border-red/15 bg-red/[0.06] px-3 py-1 text-xs font-bold text-red">
      <span className="truncate">{label}</span>
      <button
        type="button"
        onClick={onRemove}
        className={cn(
          "flex h-4 w-4 shrink-0 items-center justify-center rounded-full transition hover:bg-red/15",
        )}
        aria-label={`Remove ${label} filter`}
      >
        <X size={11} />
      </button>
    </span>
  );
}
