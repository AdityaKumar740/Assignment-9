import { getMongoConnection } from "@/lib/mongodb";
import { menuItemCreateSchema } from "@/lib/menu-input";
import { loadVendors, mapMenuItems } from "@/lib/menu-server";
import type { VendorMenuItemsResponse } from "@/lib/menu";
import { requireVendor } from "@/lib/vendor-auth";
import {
  getVendorSubscriptionState,
  subscriptionLimitResponse,
} from "@/lib/vendor-subscription";

export async function GET() {
  const auth = await requireVendor();
  if (!auth.ok) {
    return auth.response;
  }

  try {
    const { client, database } = getMongoConnection();
    await client.connect();

    const documents = await database
      .collection("menuItems")
      .find({ vendorId: auth.vendorId })
      .sort({ createdAt: -1 })
      .toArray();

    const vendors = await loadVendors(database, documents);
    const items = mapMenuItems(documents, vendors);
    const payload: VendorMenuItemsResponse = { items };

    return Response.json(payload, {
      headers: {
        "Cache-Control": "no-store",
      },
    });
  } catch (error) {
    console.error("Failed to load vendor menu items:", error);
    return Response.json(
      {
        error: "menu_unavailable",
        message: "We could not load your menu right now. Please try again.",
      },
      { status: 500 },
    );
  }
}

export async function POST(request: Request) {
  const auth = await requireVendor();
  if (!auth.ok) {
    return auth.response;
  }

  const body = await request.json().catch(() => null);
  const parsed = menuItemCreateSchema.safeParse(body);

  if (!parsed.success) {
    return Response.json(
      {
        error: "invalid_menu_item",
        message: "Check the menu item details and try again.",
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
    const { client, database } = getMongoConnection();
    await client.connect();

    if (parsed.data.isAvailable !== false) {
      const subscription = await getVendorSubscriptionState(database, auth.vendorId);

      if (!subscription.canActivateAnother) {
        return subscriptionLimitResponse(subscription);
      }
    }

    const now = new Date();
    const result = await database.collection("menuItems").insertOne({
      vendorId: auth.vendorId,
      itemName: parsed.data.itemName,
      category: parsed.data.category,
      description: parsed.data.description,
      price: parsed.data.price,
      location: parsed.data.location,
      images: parsed.data.images,
      isAvailable: parsed.data.isAvailable ?? true,
      status: "pending",
      createdAt: now,
      updatedAt: now,
    });

    const document = await database
      .collection("menuItems")
      .findOne({ _id: result.insertedId });

    if (!document) {
      throw new Error("The new menu item could not be read back.");
    }

    const vendors = await loadVendors(database, [document]);
    const [item] = mapMenuItems([document], vendors);

    return Response.json({ item }, { status: 201 });
  } catch (error) {
    console.error("Failed to create menu item:", error);
    return Response.json(
      {
        error: "menu_item_create_failed",
        message: "We could not save this menu item. Please try again.",
      },
      { status: 500 },
    );
  }
}
