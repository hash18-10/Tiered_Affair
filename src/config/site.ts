import type { FulfilmentOption } from "@/types";

/*
 * Central business settings. Update values here rather than in components.
 * `siteUrl` is used for metadata, sitemap and robots. Replace it with the final
 * Vercel or custom domain before launch.
 */
export const siteConfig = {
  name: "The Tiered Affair",
  siteUrl: "https://the-tiered-affair.vercel.app",
  title: "The Tiered Affair | Christmas Dessert Collection",
  description:
    "Handcrafted Christmas brownies, cupcakes, cheesecake dessert boxes, biscuits and chocolates from The Tiered Affair. Order through WhatsApp.",
  tagline: "MADE WITH LOVE, WRAPPED IN CHRISTMAS MAGIC. ✨",
  footerTagline: "Made with love, wrapped in Christmas magic. ✨",
  collectionName: "Christmas Special Collection",
  locale: "en_IN",
  currency: "INR",
  currencyLocale: "en-IN",
} as const;

export const contactConfig = {
  /** WhatsApp number in international format, digits only (no +). */
  whatsappNumber: "919003424624",
  /** Display format for humans. */
  whatsappDisplay: "+91 9003424624",
  instagramUrl:
    "https://www.instagram.com/the_tiered_affair?knvt=MW5tbWJud2tleHplNg==",
  instagramHandle: "@the_tiered_affair",
} as const;

export const orderConfig = {
  /** Upper limit per product line in the cart. */
  maxQuantityPerItem: 99,
  /** Fulfilment options shown in checkout. Set `enabled: false` to hide one. */
  fulfilmentOptions: [
    { value: "pickup", label: "Pickup", enabled: true, requiresAddress: false },
    {
      value: "delivery",
      label: "Delivery (subject to confirmation)",
      enabled: false,
      requiresAddress: true,
    },
  ] satisfies FulfilmentOption[],
} as const;

export const navigationLinks = [
  { label: "Home", href: "/#home" },
  { label: "Menu", href: "/#menu" },
  { label: "About Us", href: "/#about" },
  { label: "Contact", href: "/#contact" },
] as const;
