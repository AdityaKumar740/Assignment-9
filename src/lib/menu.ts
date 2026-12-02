export const MENU_CATEGORIES = [
  {
    name: "Classic Pizzas",
    slug: "classic-pizzas",
    description: "The ones you grew up loving — simple, saucy, and done right.",
  },
  {
    name: "Vegetarian Pizzas",
    slug: "vegetarian-pizzas",
    description: "Garden-fresh toppings, bright herbs, and plenty of melty cheese.",
  },
  {
    name: "Meat Lovers",
    slug: "meat-lovers",
    description: "Loaded slices for serious appetites and bold cravings.",
  },
  {
    name: "Specialty/Gourmet Pizzas",
    slug: "specialty-gourmet-pizzas",
    description: "Chef-led combinations with premium ingredients and big personality.",
  },
  {
    name: "Sides and Appetizers",
    slug: "sides-and-appetizers",
    description: "Garlic knots, crispy bites, and everything worth sharing.",
  },
  {
    name: "Beverages and Desserts",
    slug: "beverages-and-desserts",
    description: "Cold drinks and sweet finishes for the perfect last bite.",
  },
] as const;

export type MenuCategory = (typeof MENU_CATEGORIES)[number];
export type MenuCategoryName = MenuCategory["name"];

export const MENU_APPROVAL_STATUSES = ["pending", "approved", "rejected"] as const;

export type MenuApprovalStatus = (typeof MENU_APPROVAL_STATUSES)[number];

export const MENU_SORT_OPTIONS = [
  { value: "newest", label: "Newest first" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
] as const;

export type MenuSort = (typeof MENU_SORT_OPTIONS)[number]["value"];

export const MENU_PAGE_SIZE = 9;

export interface MenuItemVendor {
  id: string;
  businessName: string;
}

export interface MenuItem {
  id: string;
  itemName: string;
  category: string;
  description: string;
  price: number;
  location: string;
  images: string[];
  vendor: MenuItemVendor;
  createdAt: string;
  updatedAt?: string;
  status: MenuApprovalStatus;
  isAvailable: boolean;
  rejectionReason?: string;
}

export interface MenuItemsResponse {
  items: MenuItem[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  locations: string[];
}

export interface MenuItemResponse {
  item: MenuItem;
}

export interface VendorMenuItemsResponse {
  items: MenuItem[];
}

const priceFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 2,
});

export function formatMenuPrice(price: number) {
  return Number.isFinite(price) ? priceFormatter.format(price) : "—";
}

export function getPrimaryImage(item: MenuItem) {
  return item.images.find((image) => typeof image === "string" && image.trim().length > 0) ?? null;
}

export function isMenuCategoryName(value: string): value is MenuCategoryName {
  return MENU_CATEGORIES.some((category) => category.name === value);
}

export function isMenuSort(value: string): value is MenuSort {
  return MENU_SORT_OPTIONS.some((option) => option.value === value);
}

export function isMenuApprovalStatus(value: unknown): value is MenuApprovalStatus {
  return (
    typeof value === "string" &&
    MENU_APPROVAL_STATUSES.some((status) => status === value)
  );
}

export function getApprovalStatusLabel(status: MenuApprovalStatus) {
  switch (status) {
    case "approved":
      return "Approved";
    case "rejected":
      return "Changes requested";
    default:
      return "Pending review";
  }
}

