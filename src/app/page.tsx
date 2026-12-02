"use client";

import { motion } from "framer-motion";
import { ArrowRight, Clock3, Leaf, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden bg-cream">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-16 sm:px-8 lg:min-h-[590px] lg:grid-cols-[1fr_0.85fr] lg:px-10 lg:py-20">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65 }} className="relative z-10">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-red/15 bg-white px-3 py-1.5 text-sm font-bold text-red">
              <Leaf size={15} />
              Fresh dough, daily
            </div>
            <h1 className="max-w-2xl font-display text-5xl leading-[0.98] font-bold tracking-tight text-ink sm:text-6xl lg:text-[72px]">
              Good pizza.
              <br />
              <span className="text-red">Great moments.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-ink/65">
              Handcrafted with slow-fermented dough, premium ingredients, and a fire for real flavor.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button size="lg" className="group">
                Order now
                <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
              </Button>
              <Button size="lg" variant="outline">View menu</Button>
            </div>
            <div className="mt-9 flex flex-wrap items-center gap-6 text-sm font-semibold text-ink/70">
              <span className="flex items-center gap-2"><Clock3 size={17} className="text-orange" />25–35 min delivery</span>
              <span className="flex items-center gap-2"><Star size={17} className="fill-orange text-orange" />4.9 average rating</span>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.92, rotate: 4 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: 0.75, delay: 0.1 }} className="relative mx-auto flex h-[330px] w-[330px] items-center justify-center sm:h-[430px] sm:w-[430px]">
            <div className="absolute inset-2 rounded-full bg-orange/10" />
            <div className="pizza-visual relative h-[280px] w-[280px] rounded-full shadow-[0_28px_55px_rgba(107,55,28,0.22)] sm:h-[360px] sm:w-[360px]">
              <div className="topping topping-one" />
              <div className="topping topping-two" />
              <div className="topping topping-three" />
              <div className="basil basil-one" />
              <div className="basil basil-two" />
              <div className="basil basil-three" />
            </div>
          </motion.div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="mb-9 flex items-end justify-between gap-4">
            <div>
              <p className="mb-2 text-sm font-bold uppercase tracking-[0.18em] text-red">Customer favorites</p>
              <h2 className="font-display text-3xl font-bold text-ink sm:text-4xl">Made for every craving</h2>
            </div>
            <a href="#menu" className="hidden text-sm font-bold text-red hover:text-red-dark sm:block">See full menu →</a>
          </div>
          <div className="grid gap-5 md:grid-cols-3" id="menu">
            {[
              { name: "The Hot Honey", label: "Sweet heat", price: "$18", color: "bg-[#f6c66d]" },
              { name: "Garden Margherita", label: "Fresh & classic", price: "$16", color: "bg-[#bfcf99]" },
              { name: "Smoky Pepperoni", label: "Bold & crispy", price: "$19", color: "bg-[#ef9a72]" },
            ].map((pizza, index) => (
              <motion.div key={pizza.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ delay: index * 0.08 }}>
                <Card className="group h-full overflow-hidden">
                  <div className={`relative h-52 ${pizza.color}`}>
                    <div className="mini-pizza absolute left-1/2 top-1/2 h-36 w-36 -translate-x-1/2 -translate-y-1/2 rounded-full transition-transform duration-500 group-hover:scale-105 group-hover:rotate-6" />
                  </div>
                  <div className="flex items-start justify-between p-5">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-orange">{pizza.label}</p>
                      <h3 className="mt-1 font-display text-xl font-bold text-ink">{pizza.name}</h3>
                    </div>
                    <span className="rounded-full bg-cream px-3 py-1 text-sm font-bold text-red">{pizza.price}</span>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
