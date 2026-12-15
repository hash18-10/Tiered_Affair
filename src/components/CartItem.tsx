"use client";

import Image from "next/image";
import { Minus, Plus, Trash } from "lucide-react";
import { orderConfig } from "@/config/site";
import { useCart } from "@/hooks/useCart";
import { formatPrice } from "@/lib/utils";
import type { CartSummaryLine } from "@/lib/cart";

interface CartItemProps {
  line: CartSummaryLine;
}

export function CartItem({ line }: CartItemProps) {
  const { setQuantity, removeItem } = useCart();
  const { product, packSize, quantity, pieces, lineTotal } = line;
  const max = orderConfig.maxQuantityPerItem;
  const isBoxed = packSize > 1;
  const detailText = isBoxed
    ? `Box of ${packSize} · ${pieces} pieces`
    : product.price === null
      ? "Price on request"
      : `${formatPrice(product.price)} ${product.unitLabel}`;

  return (
    <li className="flex gap-4 py-4">
      <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-ivory">
        <Image
          src={product.image}
          alt=""
          fill
          sizes="80px"
          unoptimized={product.image.endsWith(".svg")}
          className="object-cover"
        />
      </div>

      <div className="flex flex-1 flex-col gap-2">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="font-medium text-forest">{product.name}</p>
            <p className="text-xs text-chocolate/70">{detailText}</p>
          </div>
          <button
            type="button"
            onClick={() => removeItem(product.id, packSize)}
            aria-label={`Remove ${product.name} from cart`}
            className="rounded-full p-1.5 text-chocolate/70 transition-colors hover:bg-burgundy/10 hover:text-burgundy"
          >
            <Trash className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center rounded-full border border-champagne/60" role="group" aria-label={`Quantity for ${product.name}`}>
            <button
              type="button"
              onClick={() => setQuantity(product.id, packSize, quantity - 1)}
              aria-label={`Decrease quantity of ${product.name}`}
              className="flex h-8 w-8 items-center justify-center rounded-full text-forest hover:bg-champagne/20"
            >
              <Minus className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <span className="w-8 text-center text-sm font-semibold tabular-nums">{quantity}</span>
            <button
              type="button"
              onClick={() => setQuantity(product.id, packSize, quantity + 1)}
              disabled={quantity >= max}
              aria-label={`Increase quantity of ${product.name}`}
              className="flex h-8 w-8 items-center justify-center rounded-full text-forest hover:bg-champagne/20 disabled:opacity-40"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
          <p className="text-sm font-semibold text-burgundy">
            {lineTotal === null ? "On request" : formatPrice(lineTotal)}
          </p>
        </div>
      </div>
    </li>
  );
}
