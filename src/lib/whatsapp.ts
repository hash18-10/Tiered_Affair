import { contactConfig, orderConfig, siteConfig } from "@/config/site";
import {
  getCartSummary,
  groupLinesByCategory,
} from "@/lib/cart";
import { formatPrice } from "@/lib/utils";
import { normalizeIndianMobile } from "@/lib/validation";
import type { CartLine, CustomerDetails } from "@/types";

export function buildOrderMessage(
  lines: CartLine[],
  customer: CustomerDetails,
): string {
  const summary = getCartSummary(lines);
  const fulfilmentOption = orderConfig.fulfilmentOptions.find(
    (option) => option.value === customer.fulfilment,
  );
  const phone = normalizeIndianMobile(customer.phone);

  const itemLines = groupLinesByCategory(summary.lines).flatMap((group) => [
    `${group.name}:`,
    ...group.lines.map((line) => {
      const quantityText =
        line.packSize > 1
          ? `${line.quantity} box${line.quantity > 1 ? "es" : ""} of ${line.packSize} (${line.pieces} pcs)`
          : `${line.quantity}`;
      const price =
        line.lineTotal === null
          ? ""
          : ` (${formatPrice(line.lineTotal)}${line.product.priceNote ? ` ${line.product.priceNote}` : ""})`;
      return `- ${line.product.name} × ${quantityText}${price}`;
    }),
    "",
  ]);

  const pricingLine =
    summary.subtotal !== null
      ? `Subtotal: ${formatPrice(summary.subtotal)}${summary.hasExtraCharges ? " + packaging" : ""}`
      : "Pricing: Please confirm the final price for my order.";

  const customerLines = [
    `Name: ${customer.name.trim()}`,
    `Phone: ${phone ? `+91 ${phone}` : customer.phone.trim()}`,
    `Preferred Date: ${customer.preferredDate}`,
    `Fulfilment Preference: ${fulfilmentOption?.label ?? customer.fulfilment}`,
  ];
  if (fulfilmentOption?.requiresAddress) {
    customerLines.push(`Address: ${customer.address.trim()}`);
  }
  customerLines.push(
    `Additional Notes: ${customer.notes.trim() || "None"}`,
  );

  return [
    `Hello ${siteConfig.name}! 🎄`,
    "",
    `I would like to place an order from your ${siteConfig.collectionName}.`,
    "",
    "*ORDER DETAILS*",
    "",
    ...itemLines,
    `Total Quantity: ${summary.itemCount}`,
    pricingLine,
    "",
    "*CUSTOMER DETAILS*",
    "",
    ...customerLines,
    "",
    "Please confirm the availability, final price and order details.",
    "",
    "Thank you! ✨",
  ].join("\n");
}

export function buildWhatsAppOrderUrl(message: string): string {
  return `https://wa.me/${contactConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function buildWhatsAppContactUrl(): string {
  return `https://wa.me/${contactConfig.whatsappNumber}`;
}
