"use client";

import { LogOut, Menu, ShoppingBag, X } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { env } from "@/lib/env";
import { authClient } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const { data: session } = authClient.useSession();

  async function handleSignOut() {
    try {
      const { error } = await authClient.signOut();
      if (error) {
        toast.error(error.message || "Unable to sign out. Please try again.");
        return;
      }
      setOpen(false);
      router.refresh();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Unable to sign out. Please try again.");
    }
  }

  return (
    <header className="sticky top-0 z-50 border-b border-ink/[0.06] bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
        <Link href="/" className="flex items-center gap-2" aria-label={`${env.appName} home`}>
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-red text-xl shadow-[0_8px_18px_rgba(183,47,37,0.2)]">🍕</span>
          <span className="font-display text-xl font-bold text-ink">{env.appName}</span>
        </Link>
        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary navigation">
          <a href="#menu" className="text-sm font-bold text-ink/70 hover:text-red">Menu</a>
          <a href="#about" className="text-sm font-bold text-ink/70 hover:text-red">Our story</a>
          <a href="#locations" className="text-sm font-bold text-ink/70 hover:text-red">Locations</a>
        </nav>
        <div className="flex items-center gap-2">
          <button className="hidden h-10 items-center gap-2 rounded-full bg-red px-5 text-sm font-bold text-white md:flex">
            <ShoppingBag size={17} />Order
          </button>
          {session ? (
            <Button type="button" variant="outline" size="sm" onClick={handleSignOut}>
              <LogOut size={15} />Sign out
            </Button>
          ) : (
            <Link href="/sign-in" className="inline-flex rounded-full px-3 py-2 text-sm font-bold text-red hover:bg-cream sm:px-4">
              Sign in
            </Link>
          )}
          <button type="button" className="flex h-10 w-10 items-center justify-center rounded-full text-ink md:hidden" aria-expanded={open} aria-label="Toggle navigation" onClick={() => setOpen((value) => !value)}>
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="border-t border-ink/[0.06] bg-white px-5 py-5 md:hidden" aria-label="Mobile navigation">
          <div className="mx-auto flex max-w-7xl flex-col gap-4">
            <a href="#menu" onClick={() => setOpen(false)} className="font-bold text-ink">Menu</a>
            <a href="#about" onClick={() => setOpen(false)} className="font-bold text-ink">Our story</a>
            <a href="#locations" onClick={() => setOpen(false)} className="font-bold text-ink">Locations</a>
          </div>
        </nav>
      )}
    </header>
  );
}
