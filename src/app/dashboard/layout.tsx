import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Suspense, type ReactNode } from "react";
import { DashboardSidebar } from "@/components/dashboard/sidebar";
import { Loading } from "@/components/loading";
import { buttonVariants } from "@/components/ui/button";
import { getServerSession } from "@/lib/auth";
import { cn } from "@/lib/utils";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className="bg-cream">
      <Suspense fallback={<Loading />}>
        <DashboardShell>{children}</DashboardShell>
      </Suspense>
    </div>
  );
}

async function DashboardShell({ children }: { children: ReactNode }) {
  const session = await getServerSession();

  if (!session) {
    redirect("/sign-in?next=/dashboard/menu");
  }

  if ((session.user as { role?: string }).role !== "vendor") {
    redirect("/menu");
  }

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col md:flex-row">
      <DashboardSidebar />

      <div className="min-w-0 flex-1 px-5 py-7 sm:px-8 sm:py-9">
        <div className="mb-7 flex flex-col gap-4 border-b border-ink/[0.07] pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-red">
              Vendor workspace
            </p>
            <h1 className="mt-1 font-display text-3xl font-bold tracking-tight text-ink">
              {session.user.name || "Your kitchen"}
            </h1>
            <p className="mt-1 text-sm text-ink/50">
              Manage dishes, availability, and approval status.
            </p>
          </div>

          <Link
            href="/menu"
            className={cn(buttonVariants({ variant: "outline", size: "sm" }), "w-fit")}
          >
            View public menu
            <ArrowUpRight size={15} />
          </Link>
        </div>

        {children}
      </div>
    </div>
  );
}
