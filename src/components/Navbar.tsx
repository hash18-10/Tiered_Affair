"use client";

import Link from "next/link";
import { useEffect, useId, useState } from "react";
import { Menu, ShoppingBag, X } from "lucide-react";
import { InstagramIcon } from "@/components/Icons";
import { contactConfig, navigationLinks, siteConfig } from "@/config/site";
import { useCart } from "@/hooks/useCart";

interface NavbarProps {
  onOpenCart: () => void;
}

export function Navbar({ onOpenCart }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { itemCount, isHydrated } = useCart();
  const menuId = useId();
  const displayCount = isHydrated ? itemCount : 0;

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-champagne/40 bg-ivory">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8"
      >
        <Link
          href="/#home"
          className="flex flex-col leading-none"
          aria-label={`${siteConfig.name} home`}
        >
          <span className="font-display text-xl tracking-wide text-forest sm:text-2xl">
            The Tiered Affair
          </span>
          <span className="mt-1 text-[0.6rem] uppercase tracking-[0.3em] text-champagne">
            Christmas Collection
          </span>
        </Link>

        <ul className="hidden items-center gap-7 text-sm font-medium text-chocolate md:flex">
          {navigationLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="transition-colors hover:text-burgundy"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1 sm:gap-2">
          <a
            href={contactConfig.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Follow The Tiered Affair on Instagram (opens in a new tab)"
            className="rounded-full p-2 text-forest transition-colors hover:bg-forest/5 hover:text-burgundy"
          >
            <InstagramIcon className="h-5 w-5" />
          </a>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Open shopping cart, ${displayCount} ${displayCount === 1 ? "item" : "items"}`}
            className="relative rounded-full p-2 text-forest transition-colors hover:bg-forest/5 hover:text-burgundy"
          >
            <ShoppingBag className="h-5 w-5" aria-hidden="true" />
            {displayCount > 0 && (
              <span
                aria-hidden="true"
                className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-burgundy px-1 text-[0.65rem] font-semibold text-ivory"
              >
                {displayCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls={menuId}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="rounded-full p-2 text-forest transition-colors hover:bg-forest/5 md:hidden"
          >
            {menuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div
          id={menuId}
          className="border-t border-champagne/40 bg-ivory md:hidden"
        >
          <ul className="mx-auto flex max-w-7xl flex-col px-4 py-2">
            {navigationLinks.map((link) => (
              <li key={link.href} className="border-b border-champagne/20 last:border-0">
                <Link
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="block py-3 font-display text-lg text-forest"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
