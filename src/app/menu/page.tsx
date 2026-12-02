import type { Metadata } from "next";
import { BrowseMenu } from "@/components/menu/browse-menu";

export const metadata: Metadata = {
  title: "Browse the Menu — PizzaHub",
  description:
    "Search and filter approved dishes from local PizzaHub kitchens by category, location, and price.",
};

export default function MenuPage() {
  return <BrowseMenu />;
}
