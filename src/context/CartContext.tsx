"use client";

import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import {
  addToCart,
  getCartItemCount,
  removeFromCart,
  resolvePackSize,
  setCartQuantity,
} from "@/lib/cart";
import {
  getBrowserStorage,
  loadCartLines,
  saveCartLines,
} from "@/lib/cartStorage";
import { getProductById } from "@/data/products";
import type { CartLine } from "@/types";

export interface CartContextValue {
  lines: CartLine[];
  itemCount: number;
  /** False during server render and the first client render, to avoid hydration mismatches. */
  isHydrated: boolean;
  /** Returns false when the product, or the pack size, is not available. */
  addItem: (productId: string, packSize?: number, quantity?: number) => boolean;
  setQuantity: (productId: string, packSize: number, quantity: number) => void;
  removeItem: (productId: string, packSize: number) => void;
  clearCart: () => void;
}

export const CartContext = createContext<CartContextValue | null>(null);

const noopSubscribe = () => () => {};

export function CartProvider({ children }: { children: ReactNode }) {
  // Server and first client render see an empty, unhydrated cart; the client then switches to true.
  const isHydrated = useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );
  const [lines, setLines] = useState<CartLine[]>(() =>
    loadCartLines(getBrowserStorage()),
  );

  useEffect(() => {
    if (!isHydrated) return;
    saveCartLines(getBrowserStorage(), lines);
  }, [lines, isHydrated]);

  const addItem = useCallback(
    (productId: string, packSize?: number, quantity = 1) => {
      const product = getProductById(productId);
      if (!product || !product.available) return false;
      if (resolvePackSize(product, packSize) === null) return false;
      setLines((previous) => addToCart(previous, productId, packSize, quantity));
      return true;
    },
    [],
  );

  const setQuantity = useCallback(
    (productId: string, packSize: number, quantity: number) => {
      setLines((previous) =>
        setCartQuantity(previous, productId, packSize, quantity),
      );
    },
    [],
  );

  const removeItem = useCallback((productId: string, packSize: number) => {
    setLines((previous) => removeFromCart(previous, productId, packSize));
  }, []);

  const clearCart = useCallback(() => setLines([]), []);

  const value = useMemo<CartContextValue>(
    () => ({
      lines,
      itemCount: getCartItemCount(lines),
      isHydrated,
      addItem,
      setQuantity,
      removeItem,
      clearCart,
    }),
    [lines, isHydrated, addItem, setQuantity, removeItem, clearCart],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
