"use client";

import { ArrowUpRight, Beef, CupSoda, Leaf, Pizza, Soup, Sparkles } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { MENU_CATEGORIES } from "@/lib/menu";
import { cn } from "@/lib/utils";

const categoryVisuals: Array<{
  icon: LucideIcon;
  iconClass: string;
  glowClass: string;
}> = [
  { icon: Pizza, iconClass: "bg-red/10 text-red", glowClass: "group-hover:bg-red/[0.06]" },
  {
    icon: Leaf,
    iconClass: "bg-[#3c8052]/10 text-[#3c8052]",
    glowClass: "group-hover:bg-[#3c8052]/[0.06]",
  },
  {
    icon: Beef,
    iconClass: "bg-orange/15 text-[#9a4a16]",
    glowClass: "group-hover:bg-orange/[0.08]",
  },
  {
    icon: Sparkles,
    iconClass: "bg-[#7b4b8a]/10 text-[#7b4b8a]",
    glowClass: "group-hover:bg-[#7b4b8a]/[0.06]",
  },
  {
    icon: Soup,
    iconClass: "bg-[#b07b22]/10 text-[#8a5d12]",
    glowClass: "group-hover:bg-[#b07b22]/[0.07]",
  },
  {
    icon: CupSoda,
    iconClass: "bg-[#2c6e7f]/10 text-[#2c6e7f]",
    glowClass: "group-hover:bg-[#2c6e7f]/[0.06]",
  },
];

export function MenuCategories({
  activeCategory,
  onSelectCategory,
}: {
  activeCategory?: string | null;
  onSelectCategory?: (category: string) => void;
}) {
  return (
    <section id="categories" className="scroll-mt-24 bg-cream py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal className="mx-auto mb-11 max-w-2xl text-center">
          <p className="mb-2 text-sm font-bold uppercase tracking-[0.18em] text-red">
            Pizza categories
          </p>
          <h2 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-[42px]">
            A slice for every craving
          </h2>
          <p className="mt-3 text-base leading-7 text-ink/60">
            From time-honored classics to chef-led specials, find exactly what your appetite is
            asking for.
          </p>
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {MENU_CATEGORIES.map((category, index) => {
            const visual = categoryVisuals[index];
            const Icon = visual.icon;
            const isActive = activeCategory === category.name;

            return (
              <Reveal key={category.name} delay={index * 0.06}>
                <button
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => onSelectCategory?.(category.name)}
                  className={cn(
                    "group relative flex h-full w-full flex-col overflow-hidden rounded-card border border-ink/[0.07] bg-white p-6 text-left shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-red/20 hover:shadow-[0_22px_50px_rgba(72,46,27,0.14)]",
                    isActive && "border-red/30 ring-2 ring-red/10",
                  )}
                >
                  <span
                    className={`pointer-events-none absolute inset-0 bg-cream/0 transition-colors duration-300 ${visual.glowClass}`}
                  />
                  <Icon
                    size={132}
                    strokeWidth={1}
                    className="pointer-events-none absolute -bottom-7 -right-5 text-ink opacity-[0.035] transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6"
                  />

                  <span className="relative flex items-start justify-between gap-4">
                    <span
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl ${visual.iconClass}`}
                    >
                      <Icon size={23} />
                    </span>
                    <span className="text-xs font-bold tracking-[0.18em] text-ink/25">
                      0{index + 1}
                    </span>
                  </span>

                  <span className="relative mt-5 block font-display text-xl font-bold tracking-tight text-ink">
                    {category.name}
                  </span>
                  <span className="relative mt-2 block flex-1 text-sm leading-6 text-ink/60">
                    {category.description}
                  </span>

                  <span className="relative mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-red">
                    {isActive ? "Showing now" : "Explore category"}
                    <ArrowUpRight
                      size={16}
                      className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </span>
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
