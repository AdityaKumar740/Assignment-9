"use client";

import { AnimatePresence, motion } from "framer-motion";
import { LogOut, Menu, Pizza, ShoppingBag, X } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { authClient } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";
import { env } from "@/lib/env";

const navigation = [
  { href: "/menu", label: "Browse menu" },
  { href: "/#categories", label: "Categories" },
  { href: "/#why-us", label: "Why PizzaHub" },
  { href: "/#how-it-works", label: "How it works" },
];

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
    <header className="sticky top-0 z-50 border-b border-ink/[0.06] bg-cream/85 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8 lg:px-10">
        <Link href="/" className="flex items-center gap-2.5" aria-label={`${env.appName} home`}>
          <span className="relative flex h-11 w-11 items-center justify-center rounded-full bg-red text-white shadow-[0_8px_18px_rgba(183,47,37,0.24)]">
            <Pizza size={22} />
            <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-orange ring-2 ring-cream" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-xl font-bold text-ink">{env.appName}</span>
            <span className="mt-1 text-[10px] font-bold uppercase tracking-[0.18em] text-ink/40">
              Wood-fired · Local
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full px-3.5 py-2 text-sm font-bold text-ink/65 transition-colors hover:bg-white hover:text-red"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/menu"
            className="hidden h-10 items-center gap-2 rounded-full bg-red px-5 text-sm font-bold text-white shadow-[0_10px_24px_rgba(183,47,37,0.2)] transition-all hover:-translate-y-0.5 hover:bg-red-dark md:flex"
          >
            <ShoppingBag size={17} />
            Order now
          </Link>

          {session ? (
            <div className="flex items-center gap-2">
              <span className="hidden max-w-28 truncate text-sm font-bold text-ink/60 xl:block">
                {session.user.name}
              </span>
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="hidden sm:inline-flex"
                onClick={handleSignOut}
              >
                <LogOut size={15} />
                Sign out
              </Button>
            </div>
          ) : (
            <Link
              href="/sign-in"
              className="hidden rounded-full px-3.5 py-2 text-sm font-bold text-red transition-colors hover:bg-white sm:inline-flex"
            >
              Sign in
            </Link>
          )}

          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-full text-ink transition-colors hover:bg-white lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-navigation"
            aria-label="Toggle navigation"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {open && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.24, ease: "easeInOut" }}
            className="overflow-hidden border-t border-ink/[0.06] bg-cream lg:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-1 px-5 py-5 sm:px-8">
              {navigation.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-3 py-3 text-sm font-bold text-ink/75 transition-colors hover:bg-white hover:text-red"
                >
                  {item.label}
                </Link>
              ))}

              <Link
                href="/menu"
                onClick={() => setOpen(false)}
                className="mt-3 flex h-11 items-center justify-center gap-2 rounded-full bg-red px-5 text-sm font-bold text-white"
              >
                <ShoppingBag size={17} />
                Order now
              </Link>

              {session ? (
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="mt-1 flex h-11 items-center justify-center gap-2 rounded-full border border-ink/15 bg-white px-5 text-sm font-bold text-ink"
                >
                  <LogOut size={16} />
                  Sign out
                </button>
              ) : (
                <Link
                  href="/sign-in"
                  onClick={() => setOpen(false)}
                  className="mt-1 flex h-11 items-center justify-center gap-2 rounded-full border border-ink/15 bg-white px-5 text-sm font-bold text-ink"
                >
                  Sign in
                </Link>
              )}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
