"use client";

import {
  LayoutDashboard,
  LoaderCircle,
  LogOut,
  Pizza,
  Plus,
  Settings,
  ShoppingBag,
  Users,
} from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { authClient } from "@/lib/auth-client";
import { toast } from "@/components/ui/toast";
import { cn } from "@/lib/utils";

const items = [
  { label: "Overview", href: "/dashboard", icon: LayoutDashboard },
  { label: "Orders", href: "/dashboard/orders", icon: ShoppingBag },
  { label: "Menu", href: "/dashboard/menu", icon: Pizza },
  { label: "Customers", href: "/dashboard/customers", icon: Users },
  { label: "Settings", href: "/dashboard/settings", icon: Settings },
];

export function DashboardSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const [signingOut, setSigningOut] = useState(false);

  async function handleSignOut() {
    setSigningOut(true);

    try {
      const { error } = await authClient.signOut();
      if (error) {
        toast.error(error.message || "Unable to sign out. Please try again.");
        return;
      }
      router.replace("/");
      router.refresh();
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Unable to sign out. Please try again.",
      );
    } finally {
      setSigningOut(false);
    }
  }

  return (
    <aside className="flex w-full shrink-0 flex-col border-b border-ink/10 bg-white p-4 md:min-h-[calc(100vh-5rem)] md:w-64 md:border-b-0 md:border-r md:p-5">
      <div className="mb-4 flex items-center justify-between md:mb-8">
        <p className="px-2 text-xs font-bold uppercase tracking-[0.16em] text-ink/45">Workspace</p>
        <span className="rounded-full bg-orange/15 px-2.5 py-1 text-[11px] font-bold text-[#9a4a16] md:hidden">
          PizzaHub
        </span>
      </div>
      <nav aria-label="Dashboard navigation" className="flex gap-1 overflow-x-auto md:flex-col">
        {items.map(({ label, href, icon: Icon }) => {
          const active =
            href === "/dashboard"
              ? pathname === href
              : pathname === href || pathname.startsWith(`${href}/`);
          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "flex shrink-0 items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition-colors",
                active ? "bg-red/10 text-red" : "text-ink/65 hover:bg-cream hover:text-ink",
              )}
            >
              <Icon size={18} />
              {label}
            </Link>
          );
        })}
      </nav>

      <Link
        href="/dashboard/menu/new"
        className="mt-4 hidden items-center justify-center gap-2 rounded-xl border border-dashed border-ink/15 px-3 py-2.5 text-sm font-bold text-ink/60 transition-colors hover:border-orange hover:text-red md:flex"
      >
        <Plus size={16} />
        Add menu item
      </Link>

      <button
        type="button"
        onClick={handleSignOut}
        disabled={signingOut}
        className="mt-auto hidden items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-ink/60 transition-colors hover:bg-cream hover:text-red disabled:cursor-not-allowed disabled:opacity-60 md:flex"
      >
        {signingOut ? (
          <LoaderCircle size={18} className="animate-spin" />
        ) : (
          <LogOut size={18} />
        )}
        Sign out
      </button>
    </aside>
  );
}
