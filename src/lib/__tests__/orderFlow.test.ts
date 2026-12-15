import { describe, expect, it } from "vitest";
import { orderConfig } from "@/config/site";
import { validateCheckout, normalizeIndianMobile, hasErrors } from "@/lib/validation";
import { buildOrderMessage, buildWhatsAppOrderUrl } from "@/lib/whatsapp";
import type { CustomerDetails } from "@/types";

const TODAY = "2025-12-01";
const lines = [{ productId: "brownie-classic", packSize: 4, quantity: 2 }];

const validCustomer: CustomerDetails = {
  name: "Asha Rao",
  phone: "+91 98765 43210",
  preferredDate: "2025-12-20",
  fulfilment: "pickup",
  address: "",
  notes: "",
};

describe("checkout validation", () => {
  it("accepts a complete pickup order", () => {
    expect(hasErrors(validateCheckout(validCustomer, lines, TODAY))).toBe(false);
  });

  it("normalises common Indian mobile formats", () => {
    expect(normalizeIndianMobile("+91 98765-43210")).toBe("9876543210");
    expect(normalizeIndianMobile("09876543210")).toBe("9876543210");
    expect(normalizeIndianMobile("5876543210")).toBeNull();
  });

  it("rejects past dates and impossible calendar dates", () => {
    const past = validateCheckout({ ...validCustomer, preferredDate: "2025-11-30" }, lines, TODAY);
    const impossible = validateCheckout({ ...validCustomer, preferredDate: "2025-02-30" }, lines, TODAY);
    expect(past.preferredDate).toBeDefined();
    expect(impossible.preferredDate).toBe("Enter a valid date.");
  });

  it("rejects disabled delivery, requires an address once delivery is enabled, and flags an empty cart", () => {
    const disabled = validateCheckout({ ...validCustomer, fulfilment: "delivery" }, lines, TODAY);
    expect(disabled.fulfilment).toBe("Please choose a fulfilment option.");

    const delivery = orderConfig.fulfilmentOptions.find((option) => option.value === "delivery");
    if (!delivery) throw new Error("delivery option missing");
    delivery.enabled = true;
    try {
      const noAddress = validateCheckout({ ...validCustomer, fulfilment: "delivery" }, lines, TODAY);
      expect(noAddress.address).toBe("Please enter a delivery address.");
    } finally {
      delivery.enabled = false;
    }

    expect(validateCheckout(validCustomer, [], TODAY).cart).toBeDefined();
  });

  it("blocks checkout until every category minimum is met", () => {
    const belowBiscuitMinimum = [{ productId: "biscuits-homemade", packSize: 1, quantity: 4 }];
    expect(validateCheckout(validCustomer, belowBiscuitMinimum, TODAY).cart).toContain("Minimum not reached");

    const biscuitsMet = [{ productId: "biscuits-homemade", packSize: 1, quantity: 5 }];
    expect(validateCheckout(validCustomer, biscuitsMet, TODAY).cart).toBeUndefined();
  });
});

describe("WhatsApp order message", () => {
  it("lists box size, pieces and marks chocolate packaging as extra", () => {
    const message = buildOrderMessage(
      [{ productId: "chocolates-assorted", packSize: 1, quantity: 1 }],
      validCustomer,
    );
    expect(message).toContain("Assorted Homemade Chocolates");
    expect(message).toContain("+ packaging");
    expect(message).toContain("Phone: +91 9876543210");
  });

  it("lists items with box size and encodes the URL", () => {
    const message = buildOrderMessage(lines, { ...validCustomer, notes: "Gift wrap & ribbon" });

    expect(message).toContain("Brownie");
    expect(message).toContain("× 2 boxes of 4 (8 pcs)");
    expect(message).toContain("Phone: +91 9876543210");
    expect(message).toContain("Additional Notes: Gift wrap & ribbon");

    const url = buildWhatsAppOrderUrl(message);
    expect(url.startsWith("https://wa.me/919003424624?text=")).toBe(true);
    expect(decodeURIComponent(url.split("?text=")[1])).toBe(message);
    expect(url).not.toContain("&ribbon");
  });
});
