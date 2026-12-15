"use client";

import { useState } from "react";
import { Check, Minus, Plus } from "lucide-react";
import { ProductImage } from "@/components/ProductImage";
import { orderConfig } from "@/config/site";
import { getCategoryById } from "@/data/products";
import { useCart } from "@/hooks/useCart";
import { useToast } from "@/hooks/useToast";
import { describeMinimum } from "@/lib/cart";
import { formatPrice } from "@/lib/utils";
import type { Product } from "@/types";

interface ProductCardProps {
  product: Product;
  priority?: boolean;
}

export function ProductCard({ product, priority = false }: ProductCardProps) {
  const [quantity, setQuantity] = useState(1);
  const [packSize, setPackSize] = useState(product.packSizes?.[0] ?? 1);
  const [justAdded, setJustAdded] = useState(false);
  const { addItem } = useCart();
  const { showToast } = useToast();
  const max = orderConfig.maxQuantityPerItem;
  const priceText =
    product.price === null
      ? "Price on request"
      : `${formatPrice(product.price)} ${product.unitLabel}`;
  const boxPriceText =
    product.packSizes && product.price !== null
      ? `Box of ${packSize} · ${formatPrice(product.price * packSize)}`
      : null;
  const minimum = getCategoryById(product.category)?.minimum;
  const isBoxed = Boolean(product.packSizes);

  const handleAdd = () => {
    const added = addItem(product.id, packSize, quantity);
    if (!added) {
      showToast(`${product.name} is currently unavailable.`, "error");
      return;
    }
    const description = isBoxed
      ? `${quantity} × box of ${packSize} ${product.name}`
      : `${quantity} × ${product.name}`;
    showToast(`${description} added to your cart.`, "success");
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1500);
    setQuantity(1);
  };

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-chocolate/10 bg-white shadow-[0_1px_2px_rgb(44_36_33/0.06),0_18px_40px_-24px_rgb(44_36_33/0.35)] transition-shadow duration-500 hover:shadow-[0_24px_50px_-24px_rgb(44_36_33/0.45)]">
      <div className="relative aspect-[4/3] overflow-hidden bg-ivory">
        <ProductImage src={product.image} alt={product.name} priority={priority} />
        {!product.available && (
          <span className="absolute left-3 top-3 rounded-full bg-chocolate/85 px-3 py-1 text-xs font-medium text-ivory">
            Unavailable
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-3 p-6">
        <div>
          <h3 className="font-display text-xl text-forest">{product.name}</h3>
          <p className="mt-2 text-sm leading-relaxed text-chocolate/70">{product.description}</p>
        </div>

        <div className="mt-auto space-y-1 pt-1">
          <p className="text-sm tracking-wide text-champagne">
            {priceText}
            {product.priceNote && (
              <span className="text-chocolate/60"> {product.priceNote}</span>
            )}
          </p>
          {boxPriceText && <p className="text-xs text-chocolate/70">{boxPriceText}</p>}
          {minimum && (
            <p className="text-xs text-chocolate/60">
              Minimum order: {describeMinimum(minimum)}
            </p>
          )}
        </div>

        {product.packSizes && (
          <div role="radiogroup" aria-label={`Box size for ${product.name}`} className="flex gap-2">
            {product.packSizes.map((size) => (
              <button
                key={size}
                type="button"
                role="radio"
                aria-checked={packSize === size}
                disabled={!product.available}
                onClick={() => setPackSize(size)}
                className={`flex-1 rounded-full border px-3 py-2 text-xs font-medium tracking-wide transition-colors disabled:opacity-40 ${
                  packSize === size
                    ? "border-forest bg-forest text-ivory"
                    : "border-champagne/60 bg-ivory text-forest hover:bg-champagne/20"
                }`}
              >
                Box of {size}
              </button>
            ))}
          </div>
        )}

        <div className="flex items-center gap-2">
          <div className="flex items-center rounded-full border border-champagne/60 bg-ivory" role="group" aria-label={`Quantity for ${product.name}`}>
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              disabled={!product.available || quantity <= 1}
              aria-label={`Decrease quantity of ${product.name}`}
              className="flex h-10 w-10 items-center justify-center rounded-full text-forest hover:bg-champagne/20 disabled:opacity-40"
            >
              <Minus className="h-4 w-4" aria-hidden="true" />
            </button>
            <span aria-live="polite" className="w-8 text-center text-sm font-semibold tabular-nums">
              {quantity}
            </span>
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.min(max, q + 1))}
              disabled={!product.available || quantity >= max}
              aria-label={`Increase quantity of ${product.name}`}
              className="flex h-10 w-10 items-center justify-center rounded-full text-forest hover:bg-champagne/20 disabled:opacity-40"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <button
            type="button"
            onClick={handleAdd}
            disabled={!product.available}
            className="flex h-10 flex-1 items-center justify-center gap-2 rounded-full bg-forest px-4 text-sm font-medium tracking-wide text-ivory transition-colors hover:bg-champagne hover:text-forest disabled:cursor-not-allowed disabled:bg-chocolate/30"
          >
            {justAdded ? (
              <>
                <Check className="h-4 w-4" aria-hidden="true" />
                Added
              </>
            ) : product.available ? (
              "Add to cart"
            ) : (
              "Unavailable"
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
