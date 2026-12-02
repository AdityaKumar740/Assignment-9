"use client";

import { useRouter } from "next/navigation";
import { MenuItemForm } from "@/components/vendor/menu-item-form";
import { toast } from "@/components/ui/toast";
import { createVendorMenuItem } from "@/lib/menu-client";
import type { MenuItemInput } from "@/lib/menu-input";

export function CreateMenuItem() {
  const router = useRouter();

  async function handleSubmit(input: MenuItemInput) {
    await createVendorMenuItem(input);
    toast.success("Menu item submitted for approval.");
    router.push("/dashboard/menu");
    router.refresh();
  }

  return (
    <MenuItemForm
      mode="create"
      onSubmit={handleSubmit}
      submitLabel="Submit for approval"
    />
  );
}
