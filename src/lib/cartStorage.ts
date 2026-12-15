import { CART_STORAGE_KEY, sanitizeCartLines } from "@/lib/cart";
import type { CartLine } from "@/types";

export interface KeyValueStorage {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

/** Returns localStorage when available. Some browsers throw on access. */
export function getBrowserStorage(): KeyValueStorage | null {
  try {
    if (typeof window === "undefined") return null;
    return window.localStorage;
  } catch {
    return null;
  }
}

export function loadCartLines(storage: KeyValueStorage | null): CartLine[] {
  if (!storage) return [];
  try {
    const raw = storage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    return sanitizeCartLines(JSON.parse(raw));
  } catch {
    return [];
  }
}

/** Persists only product IDs and quantities. No customer details are stored. */
export function saveCartLines(
  storage: KeyValueStorage | null,
  lines: CartLine[],
): boolean {
  if (!storage) return false;
  try {
    storage.setItem(CART_STORAGE_KEY, JSON.stringify(lines));
    return true;
  } catch {
    return false;
  }
}
