"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { CartItem } from "@/components/CartItem";
import { EmptyCart } from "@/components/EmptyCart";
import { useCart } from "@/hooks/useCart";
import { formatPrice } from "@/lib/utils";
import { describeMinimum, getCartSummary, getUnmetMinimums } from "@/lib/cart";

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
}

export function CartDrawer({ open, onClose }: CartDrawerProps) {
  const { lines, isHydrated } = useCart();
  const panelRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const summary = getCartSummary(lines);
  const hasItems = summary.lines.length > 0;
  const unmet = getUnmetMinimums(lines);
  const canCheckout = hasItems && unmet.length === 0;

  useEffect(() => {
    if (!open) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }
      if (event.key !== "Tab" || !panelRef.current) return;
      const focusable = panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus();
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[60]">
      <button
        type="button"
        aria-label="Close cart"
        tabIndex={-1}
        onClick={onClose}
        className="absolute inset-0 bg-chocolate/50 backdrop-blur-[2px]"
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-title"
        className="absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-ivory shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-champagne/40 px-5 py-4">
          <h2 id="cart-title" className="font-display text-2xl text-forest">
            Your Cart
          </h2>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close cart"
            className="rounded-full p-2 text-forest hover:bg-forest/5"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5">
          {!isHydrated ? (
            <p className="py-10 text-center text-sm text-chocolate/70">Loading your cart…</p>
          ) : hasItems ? (
            <ul className="divide-y divide-champagne/30">
              {summary.lines.map((line) => (
                <CartItem key={`${line.product.id}-${line.packSize}`} line={line} />
              ))}
            </ul>
          ) : (
            <EmptyCart onContinue={onClose} />
          )}
        </div>

        {isHydrated && hasItems && (
          <div className="border-t border-champagne/40 bg-white/60 px-5 py-5">
            <div className="flex items-center justify-between text-sm">
              <span className="text-chocolate/80">Items</span>
              <span className="font-medium">{summary.itemCount}</span>
            </div>
            <div className="mt-2 flex items-center justify-between">
              <span className="font-medium text-forest">Subtotal</span>
              <span className="font-display text-xl text-burgundy">
                {summary.subtotal === null
                  ? "Price on request"
                  : `${formatPrice(summary.subtotal)}${summary.hasExtraCharges ? " + packaging" : ""}`}
              </span>
            </div>
            {summary.hasUnknownPrice && (
              <p className="mt-2 text-xs text-chocolate/70">
                Some items are priced on request. Final total will be confirmed by the bakery.
              </p>
            )}
            {unmet.length > 0 && (
              <div className="mt-4 rounded-lg border border-champagne/60 bg-ivory px-3 py-2 text-xs text-chocolate/80">
                <p className="font-medium text-forest">Minimum order not reached</p>
                <ul className="mt-1 list-disc pl-4">
                  {unmet.map((status) => (
                    <li key={status.category.id}>
                      {status.category.name}: {describeMinimum(status.minimum)} needed
                      {status.have > 0 && ` (you have ${status.have})`}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {canCheckout ? (
              <Link
                href="/checkout"
                onClick={onClose}
                className="mt-4 flex w-full items-center justify-center rounded-full bg-forest px-6 py-3 font-medium text-ivory transition-colors hover:bg-burgundy"
              >
                Proceed to checkout
              </Link>
            ) : (
              <button
                type="button"
                disabled
                className="mt-4 flex w-full cursor-not-allowed items-center justify-center rounded-full bg-chocolate/30 px-6 py-3 font-medium text-ivory"
              >
                Proceed to checkout
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
