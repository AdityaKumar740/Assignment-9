import type { Db, Document, Filter } from "mongodb";
import { ObjectId } from "mongodb";
import { getString } from "@/lib/menu-server";

export const FREE_ACTIVE_MENU_ITEM_LIMIT = 3;

export type VendorPlan = "free" | "premium";

export interface VendorSubscription {
  plan: VendorPlan;
  activeItemLimit: number | null;
}

export interface VendorSubscriptionState extends VendorSubscription {
  activeItemCount: number;
  canActivateAnother: boolean;
}

function buildUserIdFilter(userId: string): Filter<Document> {
  return ObjectId.isValid(userId)
    ? { $or: [{ id: userId }, { _id: new ObjectId(userId) }] }
    : { $or: [{ id: userId }, { _id: userId }] };
}

function isSubscriptionExpired(value: unknown) {
  if (value === null || value === undefined || value === "") {
    return false;
  }

  const expiresAt = value instanceof Date ? value : new Date(value as string | number);

  return !Number.isNaN(expiresAt.getTime()) && expiresAt.getTime() <= Date.now();
}

export async function getVendorSubscription(
  database: Db,
  vendorId: string,
): Promise<VendorSubscription> {
  const vendor = await database.collection("user").findOne(buildUserIdFilter(vendorId), {
    projection: { subscriptionPlan: 1, subscriptionExpiresAt: 1 },
  });

  const plan = getString(vendor?.subscriptionPlan).trim().toLowerCase();
  const isPremium =
    plan === "premium" && !isSubscriptionExpired(vendor?.subscriptionExpiresAt);

  return isPremium
    ? { plan: "premium", activeItemLimit: null }
    : { plan: "free", activeItemLimit: FREE_ACTIVE_MENU_ITEM_LIMIT };
}

/**
 * Counts the items that consume a vendor's subscription quota.
 *
 * For quota purposes an item is active when it has not been rejected and is
 * available for ordering. Pending and approved items count while they are
 * available; rejected and unavailable items do not.
 */
export async function countActiveMenuItems(
  database: Db,
  vendorId: string,
  excludeMenuItemId?: ObjectId,
) {
  const filter: Filter<Document> = {
    vendorId,
    status: { $ne: "rejected" },
    isAvailable: { $ne: false },
  };

  if (excludeMenuItemId) {
    filter._id = { $ne: excludeMenuItemId };
  }

  return database.collection("menuItems").countDocuments(filter);
}

export async function getVendorSubscriptionState(
  database: Db,
  vendorId: string,
  excludeMenuItemId?: ObjectId,
): Promise<VendorSubscriptionState> {
  const subscription = await getVendorSubscription(database, vendorId);
  const activeItemCount = await countActiveMenuItems(database, vendorId, excludeMenuItemId);

  return {
    ...subscription,
    activeItemCount,
    canActivateAnother:
      subscription.activeItemLimit === null ||
      activeItemCount < subscription.activeItemLimit,
  };
}

export function subscriptionLimitResponse(state: VendorSubscriptionState) {
  return Response.json(
    {
      error: "subscription_limit_reached",
      message:
        state.activeItemLimit === null
          ? "This account cannot add another active menu item."
          : `Your ${state.plan} plan allows up to ${state.activeItemLimit} active menu items. Mark an item unavailable or upgrade to premium to add more.`,
      plan: state.plan,
      limit: state.activeItemLimit,
      activeItems: state.activeItemCount,
    },
    { status: 403 },
  );
}
