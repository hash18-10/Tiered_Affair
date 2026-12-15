import { describe, expect, it } from "vitest";
import {
  CART_STORAGE_KEY,
  addToCart,
  getCartItemCount,
  getCartSummary,
  getUnmetMinimums,
  sanitizeCartLines,
  setCartQuantity,
} from "@/lib/cart";
import { loadCartLines, saveCartLines, type KeyValueStorage } from "@/lib/cartStorage";
import { orderConfig } from "@/config/site";

function memoryStorage(initial: Record<string, string> = {}): KeyValueStorage & { data: Record<string, string> } {
  const data = { ...initial };
  return {
    data,
    getItem: (key) => data[key] ?? null,
    setItem: (key, value) => {
      data[key] = value;
    },
  };
}

describe("cart rules", () => {
  it("merges repeated adds of the same box size and caps quantity at the configured maximum", () => {
    let lines = addToCart([], "brownie-classic", 4, 2);
    lines = addToCart(lines, "brownie-classic", 4, 1);
    expect(lines).toEqual([{ productId: "brownie-classic", packSize: 4, quantity: 3 }]);

    lines = addToCart(lines, "brownie-classic", 4, 1000);
    expect(lines[0].quantity).toBe(orderConfig.maxQuantityPerItem);
  });

  it("keeps different box sizes of the same product as separate lines", () => {
    const lines = addToCart(addToCart([], "cupcake-ganache", 4), "cupcake-ganache", 12);
    expect(lines).toHaveLength(2);
  });

  it("rejects a box size the product does not offer", () => {
    expect(addToCart([], "brownie-classic", 5)).toEqual([]);
  });

  it("removes a line when its quantity is set below one", () => {
    const lines = addToCart([], "brownie-classic", 4, 2);
    expect(setCartQuantity(lines, "brownie-classic", 4, 0)).toEqual([]);
  });

  it("ignores unknown product ids", () => {
    expect(addToCart([], "not-a-real-product")).toEqual([]);
  });

  it("prices boxed products as price per piece times box size", () => {
    const summary = getCartSummary([
      { productId: "brownie-classic", packSize: 4, quantity: 1 },
      { productId: "cupcake-ganache", packSize: 6, quantity: 1 },
    ]);
    expect(summary.itemCount).toBe(2);
    expect(summary.subtotal).toBe(60 * 4 + 60 * 6);
  });
});

describe("minimum orders", () => {
  it("counts pieces for brownies and cupcakes, so one box of 4 is enough", () => {
    expect(getUnmetMinimums([{ productId: "brownie-classic", packSize: 4, quantity: 1 }])).toEqual([]);
  });

  it("requires 5 biscuit pieces", () => {
    const short = getUnmetMinimums([{ productId: "biscuits-homemade", packSize: 1, quantity: 4 }]);
    expect(short.map((status) => status.category.id)).toEqual(["biscuits"]);
    expect(getUnmetMinimums([{ productId: "biscuits-homemade", packSize: 1, quantity: 5 }])).toEqual([]);
  });

  it("requires at least one box of chocolates", () => {
    expect(getUnmetMinimums([{ productId: "chocolates-assorted", packSize: 1, quantity: 1 }])).toEqual([]);
  });
});

describe("cart persistence", () => {
  it("sanitises stored data: drops unknown products and merges duplicates", () => {
    const raw = [
      { productId: "brownie-classic", packSize: 4, quantity: 1 },
      { productId: "brownie-classic", packSize: 4, quantity: 2 },
      { productId: "deleted-product", packSize: 1, quantity: 4 },
      { productId: "cupcake-ganache", packSize: 4, quantity: "many" },
      { productId: "brownie-classic", packSize: 7, quantity: 1 },
      null,
    ];
    expect(sanitizeCartLines(raw)).toEqual([{ productId: "brownie-classic", packSize: 4, quantity: 3 }]);
    expect(getCartItemCount(sanitizeCartLines(raw))).toBe(3);
  });

  it("loads an empty cart when stored JSON is corrupt", () => {
    const storage = memoryStorage({ [CART_STORAGE_KEY]: "{not json" });
    expect(loadCartLines(storage)).toEqual([]);
  });

  it("saves only product ids and quantities", () => {
    const storage = memoryStorage();
    expect(saveCartLines(storage, [{ productId: "brownie-classic", packSize: 4, quantity: 2 }])).toBe(true);
    expect(JSON.parse(storage.data[CART_STORAGE_KEY])).toEqual([
      { productId: "brownie-classic", packSize: 4, quantity: 2 },
    ]);
  });

  it("degrades gracefully when storage is unavailable or throws", () => {
    expect(loadCartLines(null)).toEqual([]);
    expect(saveCartLines(null, [])).toBe(false);

    const throwing: KeyValueStorage = {
      getItem: () => {
        throw new Error("denied");
      },
      setItem: () => {
        throw new Error("quota");
      },
    };
    expect(loadCartLines(throwing)).toEqual([]);
    expect(saveCartLines(throwing, [])).toBe(false);
  });
});
