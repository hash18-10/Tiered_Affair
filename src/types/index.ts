export type CategoryId =
  | "brownies"
  | "cupcakes"
  | "cheesecake-boxes"
  | "biscuits"
  | "chocolates";

/** What a category minimum is counted in: individual pieces or boxes. */
export type MinimumUnit = "pieces" | "boxes";

export interface CategoryMinimum {
  unit: MinimumUnit;
  count: number;
}

export interface Category {
  id: CategoryId;
  name: string;
  number: string;
  description: string;
  /** Minimum that must be in the cart for this category before checkout. */
  minimum: CategoryMinimum;
}

export interface Product {
  id: string;
  name: string;
  category: CategoryId;
  description: string;
  /** Path under /public, e.g. /images/products/brownie-classic.jpg */
  image: string;
  /** Price in INR per `unitLabel`. `null` means "Price on request". */
  price: number | null;
  /** Shown next to the price, e.g. "per piece" or "per box". */
  unitLabel: string;
  /** Extra charge not included in `price`, e.g. "+ packaging". */
  priceNote?: string;
  /**
   * Box sizes (in pieces) the customer can pick. When set, `price` is per
   * piece and each cart quantity is one box of `packSize` pieces.
   */
  packSizes?: number[];
  available: boolean;
}

export interface CartLine {
  productId: string;
  /** Pieces per box for products with `packSizes`; always 1 otherwise. */
  packSize: number;
  quantity: number;
}

export interface FulfilmentOption {
  value: string;
  label: string;
  enabled: boolean;
  requiresAddress: boolean;
}

export interface CustomerDetails {
  name: string;
  phone: string;
  preferredDate: string;
  fulfilment: string;
  address: string;
  notes: string;
}

export type CheckoutErrors = Partial<
  Record<keyof CustomerDetails | "cart", string>
>;
