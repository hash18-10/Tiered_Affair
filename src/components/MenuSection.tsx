"use client";

import { useState } from "react";
import { CategoryFilter, ALL_CATEGORIES, type CategoryFilterValue } from "@/components/CategoryFilter";
import { ChristmasNotice } from "@/components/ChristmasNotice";
import { ProductGrid } from "@/components/ProductGrid";
import { siteConfig } from "@/config/site";
import { categories } from "@/data/products";

export function MenuSection() {
  const [filter, setFilter] = useState<CategoryFilterValue>(ALL_CATEGORIES);

  const activeCategory = filter === ALL_CATEGORIES ? undefined : filter;
  const activeName = categories.find((cat) => cat.id === filter)?.name;

  return (
    <section id="menu" aria-labelledby="menu-heading" className="scroll-mt-20 px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <header className="mb-10 text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-champagne">{siteConfig.collectionName}</p>
          <h2 id="menu-heading" className="mt-3 font-display text-4xl text-forest sm:text-5xl">
            Our Christmas Menu
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-chocolate/80">
            Choose your favourites, set quantities, and send your order through WhatsApp.
          </p>
        </header>

        <div className="mb-10">
          <CategoryFilter value={filter} onChange={setFilter} />
        </div>

        <h3 className="sr-only" aria-live="polite">
          {activeName ? `Showing ${activeName}` : "Showing all products"}
        </h3>

        <ProductGrid category={activeCategory} />

        <div className="mt-16">
          <ChristmasNotice />
        </div>
      </div>
    </section>
  );
}
