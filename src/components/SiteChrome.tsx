"use client";

import { useCallback, useState } from "react";
import { usePathname } from "next/navigation";
import { BackToTop } from "@/components/BackToTop";
import { CartDrawer } from "@/components/CartDrawer";
import { FloatingCartButton } from "@/components/FloatingCartButton";
import { Navbar } from "@/components/Navbar";
import { WhatsAppButton } from "@/components/WhatsAppButton";

/**
 * Hosts client-side site chrome shared by every page. The cart drawer state lives
 * here so the navbar and floating cart button can both open it.
 */
export function SiteChrome({ children }: { children: React.ReactNode }) {
  const [cartOpen, setCartOpen] = useState(false);
  const pathname = usePathname();
  const isCheckout = pathname.startsWith("/checkout");
  const closeCart = useCallback(() => setCartOpen(false), []);

  return (
    <>
      <a
        id="home"
        className="block h-0 scroll-mt-0"
        aria-hidden="true"
        tabIndex={-1}
      />
      <Navbar onOpenCart={() => setCartOpen(true)} />
      {children}
      <CartDrawer open={cartOpen} onClose={closeCart} />
      {!isCheckout && (
        <>
          <FloatingCartButton onOpen={() => setCartOpen(true)} />
          <WhatsAppButton />
        </>
      )}
      <BackToTop />
    </>
  );
}
