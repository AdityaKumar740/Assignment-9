import type { Metadata } from "next";
import { Users } from "lucide-react";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";

export const metadata: Metadata = {
  title: "Customers — PizzaHub Vendor",
  description: "Vendor customer management workspace.",
};

export default function VendorCustomersPage() {
  return (
    <EmptyState
      icon={Users}
      title="Customer tools are coming next"
      description="Customer insights and messaging are not part of this menu release yet."
      action={
        <Link href="/dashboard/menu" className={buttonVariants({ size: "sm" })}>
          Manage my menu
        </Link>
      }
    />
  );
}
