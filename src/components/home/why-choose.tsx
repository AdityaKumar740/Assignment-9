"use client";

import { BadgeCheck, Bike, Check, ChefHat, Clock3, Star, Wheat } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";

const reasons: Array<{
  icon: LucideIcon;
  title: string;
  description: string;
}> = [
  {
    icon: Wheat,
    title: "Dough made from scratch",
    description: "Slow-fermented for 48 hours for a lighter, crispier crust with real character.",
  },
  {
    icon: ChefHat,
    title: "Local kitchens, real chefs",
    description: "Every partner kitchen is verified, so you know exactly who is baking your pizza.",
  },
  {
    icon: Bike,
    title: "Hot, fast delivery",
    description: "Insulated bags and smart routing keep every slice oven-fresh until it reaches you.",
  },
  {
    icon: BadgeCheck,
    title: "No surprises",
    description: "Clear prices, honest ingredients, and live order updates from oven to doorstep.",
  },
];

const promises = [
  "Fresh dough made daily — never frozen",
  "Premium cheeses and real toppings",
  "Support for independent local kitchens",
];

export function WhyChoose() {
  return (
    <section id="why-us" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16 lg:px-10">
        <Reveal>
          <p className="mb-2 text-sm font-bold uppercase tracking-[0.18em] text-red">
            Why choose PizzaHub
          </p>
          <h2 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-[44px]">
            Pizza night, without the compromise.
          </h2>
          <p className="mt-4 max-w-xl text-base leading-7 text-ink/60">
            We believe great pizza starts long before the first bite. That is why we partner with
            passionate local kitchens and hold every ingredient to a higher standard.
          </p>

          <ul className="mt-7 space-y-3">
            {promises.map((promise) => (
              <li key={promise} className="flex items-center gap-3 text-sm font-semibold text-ink/75">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#3c8052]/10 text-[#3c8052]">
                  <Check size={14} strokeWidth={3} />
                </span>
                {promise}
              </li>
            ))}
          </ul>

          <div className="mt-9 overflow-hidden rounded-card border border-ink/[0.07] bg-cream p-5 shadow-card sm:p-6">
            <div className="flex items-center justify-between gap-5">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-red">
                  The PizzaHub promise
                </p>
                <p className="mt-2 max-w-xs font-display text-xl font-bold leading-snug text-ink">
                  Real food, made by real people, delivered with care.
                </p>
              </div>
              <div className="relative h-24 w-24 shrink-0">
                <div className="mini-pizza absolute inset-0 rounded-full" />
              </div>
            </div>
            <div className="mt-5 grid grid-cols-3 gap-3 border-t border-ink/[0.08] pt-4">
              <div>
                <p className="flex items-center gap-1 text-sm font-bold text-ink">
                  <Star size={13} className="fill-orange text-orange" />
                  4.9
                </p>
                <p className="mt-0.5 text-[11px] font-semibold text-ink/45">Local rating</p>
              </div>
              <div>
                <p className="flex items-center gap-1 text-sm font-bold text-ink">
                  <Clock3 size={13} className="text-red" />
                  25–35
                </p>
                <p className="mt-0.5 text-[11px] font-semibold text-ink/45">Minutes</p>
              </div>
              <div>
                <p className="text-sm font-bold text-ink">100%</p>
                <p className="mt-0.5 text-[11px] font-semibold text-ink/45">Fresh dough</p>
              </div>
            </div>
          </div>
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;

            return (
              <Reveal key={reason.title} delay={index * 0.08}>
                <div className="group h-full rounded-card border border-ink/[0.07] bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-orange/25 hover:shadow-[0_22px_50px_rgba(72,46,27,0.12)]">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-red/10 text-red transition-colors duration-300 group-hover:bg-red group-hover:text-white">
                    <Icon size={23} />
                  </span>
                  <h3 className="mt-5 font-display text-xl font-bold tracking-tight text-ink">
                    {reason.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-ink/60">{reason.description}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
