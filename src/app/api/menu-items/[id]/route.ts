import { getMongoConnection } from "@/lib/mongodb";
import {
  buildMenuItemIdFilter,
  loadVendors,
  mapMenuItems,
} from "@/lib/menu-server";
import type { MenuItemResponse } from "@/lib/menu";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;

  if (!id || id.length > 120) {
    return Response.json(
      { error: "invalid_menu_item", message: "That menu item id is not valid." },
      { status: 400 },
    );
  }

  try {
    const { client, database } = getMongoConnection();
    await client.connect();

    const document = await database.collection("menuItems").findOne({
      ...buildMenuItemIdFilter(id),
      status: "approved",
      isAvailable: { $ne: false },
    });

    if (!document) {
      return Response.json(
        {
          error: "menu_item_not_found",
          message: "This menu item is not available right now.",
        },
        { status: 404 },
      );
    }

    const vendors = await loadVendors(database, [document]);
    const [item] = mapMenuItems([document], vendors);
    const payload: MenuItemResponse = { item };

    return Response.json(payload, {
      headers: {
        "Cache-Control": "no-store",
      },
    });
  } catch (error) {
    console.error("Failed to load menu item:", error);
    return Response.json(
      {
        error: "menu_item_unavailable",
        message: "We could not load this menu item right now. Please try again.",
      },
      { status: 500 },
    );
  }
}
