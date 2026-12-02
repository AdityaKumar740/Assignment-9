import type { Metadata } from "next";
import { MenuDetails } from "@/components/menu/menu-details";

export const metadata: Metadata = {
  title: "Menu Item — PizzaHub",
  description:
    "View dish photos, ingredients, pricing, location, and vendor information before ordering.",
};

export default function MenuItemPage() {
  return <MenuDetails />;
}
