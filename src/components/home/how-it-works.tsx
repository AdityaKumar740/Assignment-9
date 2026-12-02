"use client";

import { ArrowRight, Bike, ShoppingBag, UtensilsCrossed } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const steps: Array<{
  icon: LucideIcon;
  title: string;
  description: string;
}> = [
  {
    icon: UtensilsCrossed,
    title: "Browse the menu",
    description:
      "Explore pizzas, sides, and drinks from verified local kitchens near you. Filter by craving and find your next favorite.",
  },
  {
    icon: ShoppingBag,
    title: "Build your order",
    description:
      "Pick your slices, add a note for the kitchen, and check out in a few taps. Clear prices, no hidden fees.",
  },
  {
    icon: Bike,
    title: "Track it to your door",
    description:
      "Follow your order in real time and get it delivered hot, fresh, and right on time. Dinner is handled.",
  },
];

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="relative scroll-mt-24 overflow-hidden bg-ink py-16 text-white sm:py-20 lg:py-24"
    >
      <div className="pointer-events-none absolute -left-24 top-0 h-72 w-72 rounded-full bg-red/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 right-0 h-80 w-80 rounded-full bg-orange/15 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal className="mx-auto mb-12 max-w-2xl text-center">
          <p className="mb-2 text-sm font-bold uppercase tracking-[0.18em] text-orange">
            How PizzaHub works
          </p>
          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[42px]">
            From craving to doorstep in three easy steps
          </h2>
          <p className="mt-3 text-base leading-7 text-white/60">
            No phone calls, no guesswork. Just great local pizza, exactly when you want it.
          </p>
        </Reveal>

        <div className="relative">
          <div className="pointer-events-none absolute left-[16%] right-[16%] top-14 hidden border-t border-dashed border-white/15 lg:block" />

          <div className="grid gap-5 md:grid-cols-3 lg:gap-6">
            {steps.map((step, index) => {
              const Icon = step.icon;

              return (
                <Reveal key={step.title} delay={index * 0.1} className="h-full">
                  <div className="group relative h-full rounded-card border border-white/10 bg-white/[0.045] p-6 transition-colors duration-300 hover:border-orange/30 hover:bg-white/[0.07] sm:p-7">
                    <span className="pointer-events-none absolute right-5 top-4 font-display text-5xl font-bold text-white/[0.06]">
                      0{index + 1}
                    </span>
                    <span className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-orange text-ink shadow-[0_12px_28px_rgba(237,125,50,0.24)]">
                      <Icon size={24} />
                    </span>
                    <h3 className="relative mt-6 font-display text-xl font-bold text-white">
                      {step.title}
                    </h3>
                    <p className="relative mt-2 text-sm leading-7 text-white/60">
                      {step.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>

        <Reveal delay={0.15} className="mt-11 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a href="#menu" className={cn(buttonVariants({ size: "lg" }), "group")}>
            Explore Pizza Menu
            <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
          </a>
          <p className="text-sm font-semibold text-white/50">No app download. No fuss. Just pizza.</p>
        </Reveal>
      </div>
    </section>
  );
}
