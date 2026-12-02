import type { Metadata } from "next";
import { Plus } from "lucide-react";
import Link from "next/link";
import { VendorMenuList } from "@/components/vendor/vendor-menu-list";
import { buttonVariants } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "My Menu Items — PizzaHub Vendor",
  description: "Manage your menu items, approval status, and availability.",
};

export default function VendorMenuPage() {
  return (
    <div>
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-display text-2xl font-bold tracking-tight text-ink">
            My Menu Items
          </h2>
          <p className="mt-1 text-sm text-ink/55">
            Track approval, edit details, and control what customers can order.
          </p>
        </div>
        <Link href="/dashboard/menu/new" className={buttonVariants({ size: "sm" })}>
          <Plus size={15} />
          Add menu item
        </Link>
      </div>

      <VendorMenuList />
    </div>
  );
}
