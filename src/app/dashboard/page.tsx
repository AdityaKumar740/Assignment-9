import type { Metadata } from "next";
import { ArrowUpRight, ClipboardCheck, Plus, UtensilsCrossed } from "lucide-react";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Vendor Dashboard — PizzaHub",
  description: "Manage your PizzaHub menu, availability, and approval status.",
};

export default function DashboardPage() {
  return (
    <div className="grid gap-5">
      <section className="rounded-card border border-ink/[0.07] bg-white p-6 shadow-card sm:p-8">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-red">Menu management</p>
        <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink">
          Keep your menu fresh
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-ink/60">
          Add new dishes, update prices and photos, and switch availability on or off. Approved
          items with availability on appear on the public menu.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/dashboard/menu" className={buttonVariants()}>
            <UtensilsCrossed size={16} />
            My menu items
          </Link>
          <Link href="/dashboard/menu/new" className={buttonVariants({ variant: "outline" })}>
            <Plus size={16} />
            Add menu item
          </Link>
        </div>
      </section>

      <div className="grid gap-4 sm:grid-cols-2">
        <Link
          href="/dashboard/menu"
          className="group rounded-card border border-ink/[0.07] bg-white p-6 shadow-card transition hover:-translate-y-0.5 hover:shadow-[0_20px_44px_rgba(72,46,27,0.13)]"
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-red/10 text-red">
            <UtensilsCrossed size={21} />
          </span>
          <h3 className="mt-4 font-display text-xl font-bold text-ink">My Menu Items</h3>
          <p className="mt-1 text-sm leading-6 text-ink/55">
            Edit dishes, toggle availability, and delete items you no longer serve.
          </p>
          <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-red">
            Open menu
            <ArrowUpRight size={15} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
        </Link>

        <div className="rounded-card border border-ink/[0.07] bg-white p-6 shadow-card">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#3c8052]/10 text-[#28633c]">
            <ClipboardCheck size={21} />
          </span>
          <h3 className="mt-4 font-display text-xl font-bold text-ink">Approval workflow</h3>
          <p className="mt-1 text-sm leading-6 text-ink/55">
            New dishes start as pending. Approved items are public while availability is on.
          </p>
          <Link
            href="/dashboard/menu"
            className={cn(buttonVariants({ variant: "outline", size: "sm" }), "mt-4")}
          >
            Review status
          </Link>
        </div>
      </div>
    </div>
  );
}
