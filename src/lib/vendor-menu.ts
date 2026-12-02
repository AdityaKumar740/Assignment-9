import type { Db, Document } from "mongodb";
import { buildMenuItemIdFilter, loadVendors, mapMenuItems } from "@/lib/menu-server";
import { getMongoConnection } from "@/lib/mongodb";

export async function findVendorMenuItem(id: string, vendorId: string) {
  const { client, database } = getMongoConnection();
  await client.connect();

  const document = await database
    .collection("menuItems")
    .findOne({ ...buildMenuItemIdFilter(id), vendorId });

  return { database, document };
}

export async function serializeMenuItemForResponse(
  database: Db,
  document: Document,
) {
  const vendors = await loadVendors(database, [document]);
  const [item] = mapMenuItems([document], vendors);

  return item;
}
