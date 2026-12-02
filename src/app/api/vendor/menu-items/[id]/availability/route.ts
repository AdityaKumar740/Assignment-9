import type { Document } from "mongodb";
import { ObjectId } from "mongodb";
import { z } from "zod";
import { requireVendor } from "@/lib/vendor-auth";
import {
  findVendorMenuItem,
  serializeMenuItemForResponse,
} from "@/lib/vendor-menu";
import {
  getVendorSubscriptionState,
  subscriptionLimitResponse,
} from "@/lib/vendor-subscription";

const availabilitySchema = z.object({
  isAvailable: z.boolean(),
});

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
  const parsed = availabilitySchema.safeParse(body);

  if (!parsed.success) {
    return Response.json(
      {
        error: "invalid_availability",
        message: "Send an isAvailable boolean value.",
        fields: parsed.error.issues.reduce<Record<string, string>>((fields, issue) => {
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

    const currentlyActive =
      document.status !== "rejected" && document.isAvailable !== false;
    const willBeActive =
      document.status !== "rejected" && parsed.data.isAvailable;

    if (!currentlyActive && willBeActive) {
      const subscription = await getVendorSubscriptionState(
        database,
        auth.vendorId,
        document._id instanceof ObjectId ? document._id : undefined,
      );

      if (!subscription.canActivateAnother) {
        return subscriptionLimitResponse(subscription);
      }
    }

    await database.collection("menuItems").updateOne(
      { _id: document._id } as Document,
      {
        $set: {
          isAvailable: parsed.data.isAvailable,
          updatedAt: new Date(),
        },
      },
    );

    const updatedDocument = await database
      .collection("menuItems")
      .findOne({ _id: document._id } as Document);

    if (!updatedDocument) {
      throw new Error("The updated menu item could not be read back.");
    }

    const item = await serializeMenuItemForResponse(database, updatedDocument);

    return Response.json({ item });
  } catch (error) {
    console.error("Failed to update menu item availability:", error);
    return Response.json(
      {
        error: "menu_item_availability_failed",
        message: "We could not update availability. Please try again.",
      },
      { status: 500 },
    );
  }
}
