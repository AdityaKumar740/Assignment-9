import type { Filter, Document, Sort } from "mongodb";
import { type NextRequest } from "next/server";
import {
  MENU_PAGE_SIZE,
  isMenuCategoryName,
  isMenuSort,
  type MenuItemsResponse,
  type MenuSort,
} from "@/lib/menu";
import {
  escapeRegex,
  loadVendors,
  mapMenuItems,
} from "@/lib/menu-server";
import { getMongoConnection } from "@/lib/mongodb";

const MAX_LIMIT = 48;

function getLimit(value: string | null) {
  const parsed = Number(value);
  if (!Number.isFinite(parsed)) {
    return MENU_PAGE_SIZE;
  }

  return Math.min(Math.max(Math.trunc(parsed), 1), MAX_LIMIT);
}

function getPage(value: string | null) {
  const parsed = Number(value);
  if (!Number.isFinite(parsed)) {
    return 1;
  }

  return Math.max(Math.trunc(parsed), 1);
}

function getSort(sort: MenuSort): Sort {
  switch (sort) {
    case "price-asc":
      return { price: 1, createdAt: -1 };
    case "price-desc":
      return { price: -1, createdAt: -1 };
    default:
      return { createdAt: -1 };
  }
}

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const limit = getLimit(searchParams.get("limit"));
  const requestedPage = getPage(searchParams.get("page"));
  const query = (searchParams.get("q") ?? "").trim().slice(0, 100);
  const requestedCategory = (searchParams.get("category") ?? "").trim();
  const requestedLocation = (searchParams.get("location") ?? "").trim();
  const requestedSort = (searchParams.get("sort") ?? "newest").trim();

  if (requestedCategory && !isMenuCategoryName(requestedCategory)) {
    return Response.json(
      { error: "invalid_category", message: "That menu category does not exist." },
      { status: 400 },
    );
  }

  if (requestedLocation.length > 120) {
    return Response.json(
      { error: "invalid_location", message: "That location filter is too long." },
      { status: 400 },
    );
  }

  if (!isMenuSort(requestedSort)) {
    return Response.json(
      { error: "invalid_sort", message: "That menu sort option does not exist." },
      { status: 400 },
    );
  }

  try {
    const { client, database } = getMongoConnection();
    await client.connect();

    const menuItems = database.collection("menuItems");
    const filter: Filter<Document> = {
      status: "approved",
      isAvailable: { $ne: false },
    };

    if (query) {
      filter.itemName = { $regex: escapeRegex(query), $options: "i" };
    }
    if (requestedCategory) {
      filter.category = requestedCategory;
    }
    if (requestedLocation) {
      filter.location = {
        $regex: `^${escapeRegex(requestedLocation)}$`,
        $options: "i",
      };
    }

    const [total, rawLocations] = await Promise.all([
      menuItems.countDocuments(filter),
      menuItems.distinct("location", { status: "approved", isAvailable: { $ne: false } }),
    ]);

    const totalPages = Math.ceil(total / limit);
    const page = totalPages === 0 ? 1 : Math.min(requestedPage, totalPages);

    const documents = await menuItems
      .find(filter)
      .sort(getSort(requestedSort))
      .skip((page - 1) * limit)
      .limit(limit)
      .toArray();

    const vendors = await loadVendors(database, documents);
    const items = mapMenuItems(documents, vendors);
    const locations = rawLocations
      .filter((location): location is string => typeof location === "string")
      .map((location) => location.trim())
      .filter((location) => location.length > 0)
      .sort((a, b) => a.localeCompare(b));

    const payload: MenuItemsResponse = {
      items,
      total,
      page,
      limit,
      totalPages,
      locations,
    };

    return Response.json(payload, {
      headers: {
        "Cache-Control": "no-store",
      },
    });
  } catch (error) {
    console.error("Failed to load menu items:", error);
    return Response.json(
      {
        error: "menu_unavailable",
        message: "We could not load the menu right now. Please try again in a moment.",
      },
      { status: 500 },
    );
  }
}
