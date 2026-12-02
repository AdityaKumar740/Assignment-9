import type {
  MenuItem,
  MenuItemResponse,
  MenuItemsResponse,
  MenuSort,
  VendorMenuItemsResponse,
} from "@/lib/menu";
import type { MenuItemInput, MenuItemUpdateInput } from "@/lib/menu-input";

export class ApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

async function requestJson<T>(url: string, init?: RequestInit): Promise<T> {
  const response = await fetch(url, {
    cache: "no-store",
    ...init,
    headers: {
      ...(init?.body ? { "Content-Type": "application/json" } : {}),
      ...init?.headers,
    },
  });

  const payload = (await response.json().catch(() => null)) as
    | (T & { message?: string; fields?: Record<string, string> })
    | null;

  if (!response.ok) {
    throw new ApiError(
      payload?.message || "The request could not be completed. Please try again.",
      response.status,
    );
  }

  if (!payload) {
    throw new ApiError("The server returned an unexpected response.", response.status);
  }

  return payload as T;
}

export interface MenuItemsQuery {
  q?: string;
  category?: string;
  location?: string;
  sort?: MenuSort;
  page?: number;
  limit?: number;
}

export function getMenuItems(query: MenuItemsQuery, signal?: AbortSignal) {
  const params = new URLSearchParams();

  if (query.q) params.set("q", query.q);
  if (query.category) params.set("category", query.category);
  if (query.location) params.set("location", query.location);
  if (query.sort) params.set("sort", query.sort);
  if (query.page) params.set("page", String(query.page));
  if (query.limit) params.set("limit", String(query.limit));

  const suffix = params.size > 0 ? `?${params.toString()}` : "";
  return requestJson<MenuItemsResponse>(`/api/menu-items${suffix}`, { signal });
}

export function getMenuItem(id: string, signal?: AbortSignal) {
  return requestJson<MenuItemResponse>(`/api/menu-items/${encodeURIComponent(id)}`, {
    signal,
  });
}

export function getVendorMenuItems(signal?: AbortSignal) {
  return requestJson<VendorMenuItemsResponse>("/api/vendor/menu-items", { signal });
}

export function getVendorMenuItem(id: string, signal?: AbortSignal) {
  return requestJson<MenuItemResponse>(
    `/api/vendor/menu-items/${encodeURIComponent(id)}`,
    { signal },
  );
}

export function createVendorMenuItem(input: MenuItemInput) {
  return requestJson<MenuItemResponse>("/api/vendor/menu-items", {
    method: "POST",
    body: JSON.stringify(input),
  });
}

export function updateVendorMenuItem(id: string, input: MenuItemUpdateInput) {
  return requestJson<MenuItemResponse>(
    `/api/vendor/menu-items/${encodeURIComponent(id)}`,
    {
      method: "PATCH",
      body: JSON.stringify(input),
    },
  );
}

export function setVendorMenuItemAvailability(id: string, isAvailable: boolean) {
  return updateVendorMenuItem(id, { isAvailable });
}

export function deleteVendorMenuItem(id: string) {
  return requestJson<{ ok: boolean }>(`/api/vendor/menu-items/${encodeURIComponent(id)}`, {
    method: "DELETE",
  });
}

export type { MenuItem };
