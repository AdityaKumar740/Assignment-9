import type { Db, Document, Filter } from "mongodb";
import { ObjectId } from "mongodb";
import {
  isMenuApprovalStatus,
  type MenuApprovalStatus,
  type MenuItem,
  type MenuItemVendor,
} from "@/lib/menu";

export function getString(value: unknown, fallback = "") {
  return typeof value === "string" ? value : fallback;
}

export function getNumber(value: unknown, fallback = 0) {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
}

export function getDate(value: unknown) {
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    return value;
  }

  const parsed = new Date(value as string | number);
  return Number.isNaN(parsed.getTime()) ? new Date(0) : parsed;
}

export function escapeRegex(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export function buildMenuItemIdFilter(id: string): Filter<Document> {
  const filters: Filter<Document>[] = [{ id }, { seedKey: id }];

  if (ObjectId.isValid(id)) {
    filters.push({ _id: new ObjectId(id) });
  }

  return { $or: filters };
}

export function getMenuItemStatus(document: Document): MenuApprovalStatus {
  return isMenuApprovalStatus(document.status) ? document.status : "pending";
}

export function serializeMenuItem(
  document: Document,
  vendor?: MenuItemVendor,
): MenuItem {
  const vendorId = getString(document.vendorId);
  const createdAt = getDate(document.createdAt).toISOString();
  const updatedAt = document.updatedAt ? getDate(document.updatedAt).toISOString() : undefined;
  const rejectionReason = getString(document.rejectionReason).trim();

  return {
    id: document._id ? String(document._id) : getString(document.id),
    itemName: getString(document.itemName, "PizzaHub special"),
    category: getString(document.category, "Classic Pizzas"),
    description: getString(document.description),
    price: getNumber(document.price),
    location: getString(document.location, "PizzaHub kitchen"),
    images: Array.isArray(document.images)
      ? document.images.filter(
          (image): image is string => typeof image === "string" && image.trim().length > 0,
        )
      : [],
    vendor: vendor ?? {
      id: vendorId,
      businessName: "PizzaHub partner kitchen",
    },
    createdAt,
    ...(updatedAt ? { updatedAt } : {}),
    status: getMenuItemStatus(document),
    isAvailable: document.isAvailable !== false,
    ...(rejectionReason ? { rejectionReason } : {}),
  };
}

export async function loadVendors(
  database: Db,
  documents: Document[],
): Promise<Map<string, MenuItemVendor>> {
  const vendorIds = Array.from(
    new Set(
      documents
        .map((document) => getString(document.vendorId).trim())
        .filter((vendorId) => vendorId.length > 0),
    ),
  );

  const vendors = new Map<string, MenuItemVendor>();

  if (vendorIds.length === 0) {
    return vendors;
  }

  const objectIds = vendorIds
    .filter((vendorId) => ObjectId.isValid(vendorId))
    .map((vendorId) => new ObjectId(vendorId));

  const query = {
    $or: [
      { _id: { $in: vendorIds } },
      { id: { $in: vendorIds } },
      ...(objectIds.length > 0 ? [{ _id: { $in: objectIds } }] : []),
    ],
  } as unknown as Filter<Document>;

  const vendorDocuments = await database
    .collection("user")
    .find(query)
    .project({ _id: 1, id: 1, name: 1, businessName: 1 })
    .toArray();

  for (const vendor of vendorDocuments) {
    const id = getString(vendor.id) || String(vendor._id ?? "");
    if (!id) {
      continue;
    }

    const businessName =
      getString(vendor.businessName).trim() ||
      getString(vendor.name).trim() ||
      "PizzaHub partner kitchen";

    vendors.set(id, { id, businessName });
  }

  return vendors;
}

export function mapMenuItems(
  documents: Document[],
  vendors: Map<string, MenuItemVendor>,
) {
  return documents.map((document) => {
    const vendorId = getString(document.vendorId);
    return serializeMenuItem(document, vendors.get(vendorId));
  });
}
