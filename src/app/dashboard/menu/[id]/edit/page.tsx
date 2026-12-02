import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { EditMenuItem } from "@/components/vendor/edit-menu-item";

export const metadata: Metadata = {
  title: "Edit Menu Item — PizzaHub Vendor",
  description: "Update menu item details, photos, and availability.",
};

export default function EditMenuItemPage() {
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
        <h2 className="font-display text-2xl font-bold tracking-tight text-ink">Edit Menu Item</h2>
        <p className="mt-1 text-sm leading-6 text-ink/55">
          Update the details below. Saving an approved item sends it back for review.
        </p>
      </div>

      <EditMenuItem />
    </div>
  );
}
