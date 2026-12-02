import type { Metadata } from "next";
import { ShoppingBag } from "lucide-react";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";

export const metadata: Metadata = {
  title: "Orders — PizzaHub Vendor",
  description: "Vendor order management workspace.",
};

export default function VendorOrdersPage() {
  return (
    <EmptyState
      icon={ShoppingBag}
      title="Orders are coming next"
      description="Order management is not part of this menu release yet. Your menu items and availability are ready for customers."
      action={
        <Link href="/dashboard/menu" className={buttonVariants({ size: "sm" })}>
          Manage my menu
        </Link>
      }
    />
  );
}
