import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { CreateMenuItem } from "@/components/vendor/create-menu-item";

export const metadata: Metadata = {
  title: "Add Menu Item — PizzaHub Vendor",
  description: "Create a new menu item and submit it for PizzaHub approval.",
};

export default function NewMenuItemPage() {
  return (
    <div className="max-w-3xl">
      <Link
        href="/dashboard/menu"
        className="mb-5 inline-flex items-center gap-1.5 text-sm font-bold text-ink/55 transition hover:text-red"
      >
        <ArrowLeft size={15} />
        Back to My Menu Items
      </Link>

      <div className="mb-6">
        <h2 className="font-display text-2xl font-bold tracking-tight text-ink">Add Menu Item</h2>
        <p className="mt-1 text-sm leading-6 text-ink/55">
          New dishes are submitted for approval. You can keep editing them while they are pending.
        </p>
      </div>

      <CreateMenuItem />
    </div>
  );
}
