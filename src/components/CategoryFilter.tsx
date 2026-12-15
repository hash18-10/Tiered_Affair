"use client";

import type { CategoryId } from "@/types";
import { categories } from "@/data/products";

export const ALL_CATEGORIES = "all" as const;
export type CategoryFilterValue = CategoryId | typeof ALL_CATEGORIES;

interface CategoryFilterProps {
  value: CategoryFilterValue;
  onChange: (value: CategoryFilterValue) => void;
}

export function CategoryFilter({ value, onChange }: CategoryFilterProps) {
  const options: { value: CategoryFilterValue; label: string }[] = [
    { value: ALL_CATEGORIES, label: "All" },
    ...categories.map((category) => ({ value: category.id, label: category.name })),
  ];

  return (
    <div
      role="group"
      aria-label="Filter products by category"
      className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:flex-wrap sm:justify-center sm:overflow-visible sm:px-0"
    >
      {options.map((option) => {
        const active = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(option.value)}
            className={`shrink-0 rounded-full border px-4 py-2 text-sm transition-colors ${
              active
                ? "border-forest bg-forest text-ivory"
                : "border-champagne/70 bg-ivory text-chocolate hover:border-forest hover:text-forest"
            }`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
