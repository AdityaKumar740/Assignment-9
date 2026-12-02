import type { Document } from "mongodb";
import { ObjectId } from "mongodb";
import { menuItemUpdateSchema } from "@/lib/menu-input";
import { requireVendor } from "@/lib/vendor-auth";
import {
  findVendorMenuItem,
  serializeMenuItemForResponse,
} from "@/lib/vendor-menu";
import {
  getVendorSubscriptionState,
  subscriptionLimitResponse,
} from "@/lib/vendor-subscription";

function getExcludedMenuItemId(document: Document) {
  return document._id instanceof ObjectId ? document._id : undefined;
}

function isActiveMenuItem(status: unknown, isAvailable: unknown) {
  return status !== "rejected" && isAvailable !== false;
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const auth = await requireVendor();
  if (!auth.ok) {
    return auth.response;
  }

  const { id } = await params;

  try {
    const { database, document } = await findVendorMenuItem(id, auth.vendorId);

    if (!document) {
      return Response.json(
        { error: "menu_item_not_found", message: "That menu item could not be found." },
        { status: 404 },
      );
    }

    const item = await serializeMenuItemForResponse(database, document);

    return Response.json({ item });
  } catch (error) {
    console.error("Failed to load vendor menu item:", error);
    return Response.json(
      {
        error: "menu_item_unavailable",
        message: "We could not load this menu item right now. Please try again.",
      },
      { status: 500 },
    );
  }
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const auth = await requireVendor();
  if (!auth.ok) {
    return auth.response;
  }

  const { id } = await params;
  const body = await request.json().catch(() => null);

  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return Response.json(
      { error: "invalid_request", message: "Send a valid menu item update." },
      { status: 400 },
    );
  }

  const parsed = menuItemUpdateSchema.safeParse(body);

  if (!parsed.success || Object.keys(parsed.data).length === 0) {
    return Response.json(
      {
        error: "invalid_menu_item",
        message: "Check the menu item details and try again.",
        fields: parsed.success
          ? {}
          : parsed.error.issues.reduce<Record<string, string>>((fields, issue) => {
              const key = typeof issue.path[0] === "string" ? issue.path[0] : "form";
              fields[key] ??= issue.message;
              return fields;
            }, {}),
      },
      { status: 400 },
    );
  }

  try {
    const { database, document } = await findVendorMenuItem(id, auth.vendorId);

    if (!document) {
      return Response.json(
        { error: "menu_item_not_found", message: "That menu item could not be found." },
        { status: 404 },
      );
    }

    const keys = Object.keys(parsed.data);
    const onlyAvailability = keys.length === 1 && keys[0] === "isAvailable";
    const nextStatus = onlyAvailability
      ? document.status
      : document.status === "pending"
        ? document.status
        : "pending";
    const nextIsAvailable =
      parsed.data.isAvailable ?? (document.isAvailable !== false);
    const currentlyActive = isActiveMenuItem(document.status, document.isAvailable);
    const willBeActive = isActiveMenuItem(nextStatus, nextIsAvailable);

    if (!currentlyActive && willBeActive) {
      const subscription = await getVendorSubscriptionState(
        database,
        auth.vendorId,
        getExcludedMenuItemId(document),
      );

      if (!subscription.canActivateAnother) {
        return subscriptionLimitResponse(subscription);
      }
    }

    const update: Record<string, unknown> = {
      ...parsed.data,
      updatedAt: new Date(),
    };

    if (!onlyAvailability && document.status !== "pending") {
      update.status = "pending";
      update.rejectionReason = "";
    }

    await database
      .collection("menuItems")
      .updateOne({ _id: document._id } as Document, { $set: update });

    const updatedDocument = await database
      .collection("menuItems")
      .findOne({ _id: document._id } as Document);

    if (!updatedDocument) {
      throw new Error("The updated menu item could not be read back.");
    }

    const item = await serializeMenuItemForResponse(database, updatedDocument);

    return Response.json({ item });
  } catch (error) {
    console.error("Failed to update menu item:", error);
    return Response.json(
      {
        error: "menu_item_update_failed",
        message: "We could not update this menu item. Please try again.",
      },
      { status: 500 },
    );
  }
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const auth = await requireVendor();
  if (!auth.ok) {
    return auth.response;
  }

  const { id } = await params;

  try {
    const { database, document } = await findVendorMenuItem(id, auth.vendorId);

    if (!document) {
      return Response.json(
        { error: "menu_item_not_found", message: "That menu item could not be found." },
        { status: 404 },
      );
    }

    await database.collection("menuItems").deleteOne({ _id: document._id } as Document);

    return Response.json({ ok: true });
  } catch (error) {
    console.error("Failed to delete menu item:", error);
    return Response.json(
      {
        error: "menu_item_delete_failed",
        message: "We could not delete this menu item. Please try again.",
      },
      { status: 500 },
    );
  }
}
