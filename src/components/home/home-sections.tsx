"use client";

import { useCallback, useState } from "react";
import { MenuCategories } from "@/components/home/categories";
import { FeaturedMenu } from "@/components/home/featured-menu";
import { Hero } from "@/components/home/hero";
import { HowItWorks } from "@/components/home/how-it-works";
import { WhyChoose } from "@/components/home/why-choose";

export function HomeSections() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const handleSelectCategory = useCallback((category: string) => {
    setActiveCategory(category);
    window.requestAnimationFrame(() => {
      document.getElementById("menu")?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }, []);

  const handleClearCategory = useCallback(() => {
    setActiveCategory(null);
  }, []);

  return (
    <>
      <Hero />
      <FeaturedMenu activeCategory={activeCategory} onClearCategory={handleClearCategory} />
      <MenuCategories activeCategory={activeCategory} onSelectCategory={handleSelectCategory} />
      <WhyChoose />
      <HowItWorks />
    </>
  );
}
