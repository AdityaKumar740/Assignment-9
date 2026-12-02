"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Bike, Flame, Star, Wheat } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

function HeroPizza() {
  const [imageFailed, setImageFailed] = useState(false);

  if (imageFailed) {
    return (
      <div className="pizza-visual relative h-full w-full rounded-full">
        <div className="topping topping-one" />
        <div className="topping topping-two" />
        <div className="topping topping-three" />
        <div className="basil basil-one" />
        <div className="basil basil-two" />
        <div className="basil basil-three" />
      </div>
    );
  }

  return (
    <Image
      src="https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1200&q=80"
      alt="Wood-fired pizza topped with fresh basil and melted mozzarella"
      fill
      preload
      sizes="(max-width: 1024px) 88vw, 520px"
      className="object-cover"
      onError={() => setImageFailed(true)}
    />
  );
}

export function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="home" className="relative overflow-hidden bg-cream">
      <div className="pointer-events-none absolute -left-32 top-10 h-80 w-80 rounded-full bg-orange/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-red/10 blur-3xl" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-red/20 to-transparent" />

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 lg:min-h-[660px] lg:grid-cols-[1.02fr_0.98fr] lg:px-10 lg:py-20">
        <div className="relative z-10">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-red/10 bg-white/90 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-red shadow-sm"
          >
            <Flame size={15} className="text-orange" />
            Wood-fired · Fresh dough daily
          </motion.div>

          <motion.h1
            initial={reduceMotion ? false : { opacity: 0, y: 26 }}
            animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-2xl font-display text-[52px] leading-[0.94] font-bold tracking-[-0.04em] text-ink sm:text-6xl lg:text-[82px]"
          >
            Big flavor.
            <span className="mt-1 block text-red">Fresh from the oven.</span>
          </motion.h1>

          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 22 }}
            animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16 }}
            className="mt-6 max-w-xl text-lg leading-8 text-ink/65"
          >
            Discover neighborhood pizza makers, slow-fermented crusts, and bold toppings — crafted
            with real ingredients and delivered hot to your door.
          </motion.p>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.24 }}
            className="mt-8 flex flex-col gap-3 sm:flex-row"
          >
            <Link href="/menu" className={cn(buttonVariants({ size: "lg" }), "group")}>
              Explore Pizza Menu
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </Link>
            <a
              href="#how-it-works"
              className={buttonVariants({ variant: "outline", size: "lg" })}
            >
              How it works
            </a>
          </motion.div>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={reduceMotion ? undefined : { opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-3 text-sm font-semibold text-ink/65"
          >
            <span className="flex items-center gap-2">
              <span className="flex items-center gap-0.5 text-orange" aria-hidden="true">
                {Array.from({ length: 5 }, (_, index) => (
                  <Star key={index} size={14} className="fill-current" />
                ))}
              </span>
              4.9 from local foodies
            </span>
            <span className="flex items-center gap-2">
              <Bike size={17} className="text-red" />
              25–35 min delivery
            </span>
            <span className="flex items-center gap-2">
              <Wheat size={17} className="text-red" />
              100% fresh dough
            </span>
          </motion.div>
        </div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, scale: 0.9, rotate: 5 }}
          animate={reduceMotion ? undefined : { opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-[530px]"
        >
          <div className="relative aspect-square">
            <motion.div
              animate={reduceMotion ? undefined : { rotate: 360 }}
              transition={{ duration: 70, repeat: Infinity, ease: "linear" }}
              className="absolute inset-[1%] rounded-full border border-dashed border-red/25"
            />
            <div className="absolute inset-[6%] rounded-full bg-orange/15 blur-2xl" />
            <div className="absolute inset-[8%] overflow-hidden rounded-full border-[10px] border-[#dfa35e] bg-[#f7d9a4] shadow-[0_35px_70px_rgba(107,55,28,0.28)]">
              <HeroPizza />
              <div className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-inset ring-white/30" />
            </div>

            <motion.div
              animate={reduceMotion ? undefined : { y: [0, -9, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -left-1 top-9 flex items-center gap-3 rounded-2xl border border-ink/[0.06] bg-white/95 px-3.5 py-2.5 shadow-[0_16px_36px_rgba(72,46,27,0.16)] backdrop-blur sm:-left-5"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-red/10 text-red">
                <Flame size={18} />
              </span>
              <span>
                <span className="block text-xs font-bold text-ink">Baked to order</span>
                <span className="block text-[11px] font-semibold text-ink/50">Never sitting under a lamp</span>
              </span>
            </motion.div>

            <motion.div
              animate={reduceMotion ? undefined : { y: [0, 8, 0] }}
              transition={{ duration: 5.6, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              className="absolute -right-1 bottom-10 flex items-center gap-3 rounded-2xl border border-ink/[0.06] bg-white/95 px-3.5 py-2.5 shadow-[0_16px_36px_rgba(72,46,27,0.16)] backdrop-blur sm:-right-4"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-orange/20 text-[#9a4a16]">
                <Bike size={18} />
              </span>
              <span>
                <span className="block text-xs font-bold text-ink">25–35 min</span>
                <span className="block text-[11px] font-semibold text-ink/50">Average delivery time</span>
              </span>
            </motion.div>

            <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 rounded-full bg-ink px-4 py-2 text-[11px] font-bold uppercase tracking-[0.18em] text-white shadow-lg">
              Made with love · Served hot
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
