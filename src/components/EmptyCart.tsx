import Link from "next/link";
import { ShoppingBasket } from "lucide-react";

interface EmptyCartProps {
  onContinue?: () => void;
}

export function EmptyCart({ onContinue }: EmptyCartProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-12 text-center">
      <ShoppingBasket className="h-12 w-12 text-champagne" aria-hidden="true" />
      <div>
        <p className="font-display text-xl text-forest">Your cart is empty</p>
        <p className="mt-1 text-sm text-chocolate/75">Browse the menu and add your Christmas favourites.</p>
      </div>
      <Link
        href="/#menu"
        onClick={onContinue}
        className="rounded-full bg-forest px-5 py-2.5 text-sm font-medium text-ivory transition-colors hover:bg-burgundy"
      >
        Browse the menu
      </Link>
    </div>
  );
}
