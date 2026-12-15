import { orderConfig } from "@/config/site";
import { categories, getProductById } from "@/data/products";
import type { Category, CartLine, CategoryMinimum, Product } from "@/types";

export const CART_STORAGE_KEY = "the-tiered-affair:cart:v2";

export function clampQuantity(quantity: number): number {
  if (!Number.isFinite(quantity)) return 1;
  return Math.min(
    Math.max(Math.trunc(quantity), 1),
    orderConfig.maxQuantityPerItem,
  );
}

/**
 * Returns the pack size to use for a product, or null if it is not offered.
 * Products without `packSizes` always use 1. Products with them default to
 * their first box size when none is given.
 */
export function resolvePackSize(
  product: Product,
  packSize?: number,
): number | null {
  if (!product.packSizes) return 1;
  if (packSize === undefined) return product.packSizes[0];
  return product.packSizes.includes(packSize) ? packSize : null;
}

function isSameLine(line: CartLine, productId: string, packSize: number) {
  return line.productId === productId && line.packSize === packSize;
}

export function addToCart(
  lines: CartLine[],
  productId: string,
  packSize?: number,
  quantity = 1,
): CartLine[] {
  const product = getProductById(productId);
  if (!product || !product.available) return lines;
  const size = resolvePackSize(product, packSize);
  if (size === null) return lines;

  const existing = lines.find((line) => isSameLine(line, productId, size));
  if (!existing) {
    return [
      ...lines,
      { productId, packSize: size, quantity: clampQuantity(quantity) },
    ];
  }
  return lines.map((line) =>
    isSameLine(line, productId, size)
      ? { ...line, quantity: clampQuantity(line.quantity + quantity) }
      : line,
  );
}

/** Sets an exact quantity. A quantity below 1 removes the line. */
export function setCartQuantity(
  lines: CartLine[],
  productId: string,
  packSize: number,
  quantity: number,
): CartLine[] {
  if (!Number.isFinite(quantity) || quantity < 1) {
    return removeFromCart(lines, productId, packSize);
  }
  return lines.map((line) =>
    isSameLine(line, productId, packSize)
      ? { ...line, quantity: clampQuantity(quantity) }
      : line,
  );
}

export function removeFromCart(
  lines: CartLine[],
  productId: string,
  packSize: number,
): CartLine[] {
  return lines.filter((line) => !isSameLine(line, productId, packSize));
}


/**
 * Validates untrusted data (e.g. from localStorage) against the current catalogue.
 * Drops unknown or unavailable products and invalid pack sizes, merges
 * duplicates and clamps quantities.
 */
export function sanitizeCartLines(raw: unknown): CartLine[] {
  if (!Array.isArray(raw)) return [];

  const merged = new Map<string, CartLine>();
  for (const entry of raw) {
    if (typeof entry !== "object" || entry === null) continue;
    const { productId, packSize, quantity } = entry as Record<string, unknown>;
    if (
      typeof productId !== "string" ||
      typeof packSize !== "number" ||
      typeof quantity !== "number"
    ) {
      continue;
    }

    const product = getProductById(productId);
    if (!product || !product.available) continue;
    const size = resolvePackSize(product, packSize);
    if (size === null) continue;

    const key = `${productId}|${size}`;
    const existing = merged.get(key);
    merged.set(key, {
      productId,
      packSize: size,
      quantity: (existing?.quantity ?? 0) + quantity,
    });
  }

  return Array.from(merged.values()).map((line) => ({
    ...line,
    quantity: clampQuantity(line.quantity),
  }));
}

export function getCartItemCount(lines: CartLine[]): number {
  return lines.reduce((total, line) => total + line.quantity, 0);
}

export interface CartSummaryLine {
  product: Product;
  packSize: number;
  quantity: number;
  /** Total pieces in this line (box size × boxes). */
  pieces: number;
  /** Null when the product has no configured price. */
  lineTotal: number | null;
}

export interface CartSummary {
  lines: CartSummaryLine[];
  itemCount: number;
  /** Null when any product has an unknown price. Never treated as zero. */
  subtotal: number | null;
  hasUnknownPrice: boolean;
  /** True when some line carries an extra charge not in the subtotal. */
  hasExtraCharges: boolean;
}

export function getCartSummary(lines: CartLine[]): CartSummary {
  const summaryLines: CartSummaryLine[] = [];
  for (const line of lines) {
    const product = getProductById(line.productId);
    if (!product) continue;
    const pieces = line.packSize * line.quantity;
    summaryLines.push({
      product,
      packSize: line.packSize,
      quantity: line.quantity,
      pieces,
      lineTotal: product.price === null ? null : product.price * pieces,
    });
  }

  const hasUnknownPrice = summaryLines.some((line) => line.lineTotal === null);
  const subtotal = hasUnknownPrice
    ? null
    : summaryLines.reduce((total, line) => total + (line.lineTotal ?? 0), 0);

  return {
    lines: summaryLines,
    itemCount: getCartItemCount(lines),
    subtotal,
    hasUnknownPrice,
    hasExtraCharges: summaryLines.some((line) => line.product.priceNote),
  };
}

export interface MinimumStatus {
  category: Category;
  minimum: CategoryMinimum;
  /** Pieces or boxes in the cart, matching `minimum.unit`. */
  have: number;
  met: boolean;
}

/** Minimum status for each category that is present in the cart. */
export function getMinimumStatus(lines: CartLine[]): MinimumStatus[] {
  return categories.flatMap((category) => {
    const categoryLines = lines.filter(
      (line) => getProductById(line.productId)?.category === category.id,
    );
    if (categoryLines.length === 0) return [];

    const have = categoryLines.reduce(
      (total, line) =>
        total +
        (category.minimum.unit === "pieces"
          ? line.packSize * line.quantity
          : line.quantity),
      0,
    );
    return [
      {
        category,
        minimum: category.minimum,
        have,
        met: have >= category.minimum.count,
      },
    ];
  });
}

/** Categories in the cart that are still below their minimum. */
export function getUnmetMinimums(lines: CartLine[]): MinimumStatus[] {
  return getMinimumStatus(lines).filter((status) => !status.met);
}

export function describeMinimum(minimum: CategoryMinimum): string {
  if (minimum.unit === "pieces") return `${minimum.count} pieces`;
  return minimum.count === 1 ? "1 box" : `${minimum.count} boxes`;
}


/** Groups cart lines by category, in catalogue order. */
export function groupLinesByCategory(
  lines: CartSummaryLine[],
): { name: string; lines: CartSummaryLine[] }[] {
  return categories
    .map((category) => ({
      name: category.name,
      lines: lines.filter((line) => line.product.category === category.id),
    }))
    .filter((group) => group.lines.length > 0);
}
