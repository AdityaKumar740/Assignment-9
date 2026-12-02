import type { Metadata } from "next";
import { Settings } from "lucide-react";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";

export const metadata: Metadata = {
  title: "Settings — PizzaHub Vendor",
  description: "Vendor account settings workspace.",
};

export default function VendorSettingsPage() {
  return (
    <EmptyState
      icon={Settings}
      title="Settings are coming next"
      description="Kitchen profile and account settings are not part of this menu release yet."
      action={
        <Link href="/dashboard/menu" className={buttonVariants({ size: "sm" })}>
          Manage my menu
        </Link>
      }
    />
  );
}
