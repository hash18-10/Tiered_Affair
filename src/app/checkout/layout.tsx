import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Checkout",
  description: "Review your Christmas order and send it to The Tiered Affair on WhatsApp.",
  robots: { index: false, follow: false },
  alternates: { canonical: "/checkout" },
};

export default function CheckoutLayout({ children }: { children: ReactNode }) {
  return children;
}
