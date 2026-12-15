"use client";

import { ShoppingBag } from "lucide-react";
import { useCart } from "@/hooks/useCart";

interface FloatingCartButtonProps {
  onOpen: () => void;
}

export function FloatingCartButton({ onOpen }: FloatingCartButtonProps) {
  const { itemCount, isHydrated } = useCart();

  if (!isHydrated || itemCount === 0) return null;

  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={`Open cart, ${itemCount} ${itemCount === 1 ? "item" : "items"}`}
      className="fixed bottom-4 right-4 z-40 flex items-center gap-2 rounded-full bg-forest px-4 py-3 text-sm font-medium text-ivory shadow-soft transition-colors hover:bg-burgundy"
    >
      <ShoppingBag className="h-5 w-5" aria-hidden="true" />
      <span>Cart</span>
      <span
        aria-hidden="true"
        className="flex h-5 min-w-5 items-center justify-center rounded-full bg-champagne px-1.5 text-xs font-semibold text-chocolate"
      >
        {itemCount}
      </span>
    </button>
  );
}
