import { orderConfig } from "@/config/site";
import { describeMinimum, getUnmetMinimums } from "@/lib/cart";
import type { CheckoutErrors, CartLine, CustomerDetails } from "@/types";

const INDIAN_MOBILE_PATTERN = /^[6-9]\d{9}$/;
const ISO_DATE_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/;

/** Accepts +91, 91 or 0 prefixes and common separators. Returns 10 digits or null. */
export function normalizeIndianMobile(input: string): string | null {
  let digits = input.replace(/[\s\-()]/g, "");
  if (digits.startsWith("+91")) digits = digits.slice(3);
  else if (/^91\d{10}$/.test(digits)) digits = digits.slice(2);
  else if (/^0\d{10}$/.test(digits)) digits = digits.slice(1);
  return INDIAN_MOBILE_PATTERN.test(digits) ? digits : null;
}

/** Local calendar date as YYYY-MM-DD. */
export function toIsoDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function validatePreferredDate(value: string, today: string): string | null {
  if (!value) return "Please choose a preferred date.";
  const match = ISO_DATE_PATTERN.exec(value);
  if (!match) return "Enter a valid date.";

  const [year, month, day] = [Number(match[1]), Number(match[2]), Number(match[3])];
  const check = new Date(year, month - 1, day);
  const isRealDate =
    check.getFullYear() === year &&
    check.getMonth() === month - 1 &&
    check.getDate() === day;
  if (!isRealDate) return "Enter a valid date.";
  if (value < today) return "The preferred date cannot be in the past.";
  return null;
}

export function validateCheckout(
  customer: CustomerDetails,
  lines: CartLine[],
  today: string,
): CheckoutErrors {
  const errors: CheckoutErrors = {};

  if (lines.length === 0) {
    errors.cart = "Your cart is empty. Add some treats from the menu first.";
  } else {
    const unmet = getUnmetMinimums(lines);
    if (unmet.length > 0) {
      errors.cart = `Minimum not reached: ${unmet
        .map(
          (status) =>
            `${status.category.name} needs ${describeMinimum(status.minimum)}`,
        )
        .join("; ")}.`;
    }
  }

  const name = customer.name.trim();
  if (!name) errors.name = "Please enter your full name.";
  else if (name.length < 2) errors.name = "Name must be at least 2 characters.";
  else if (name.length > 80) errors.name = "Name must be 80 characters or fewer.";

  if (!customer.phone.trim()) {
    errors.phone = "Please enter your mobile number.";
  } else if (!normalizeIndianMobile(customer.phone)) {
    errors.phone = "Enter a valid 10-digit Indian mobile number.";
  }

  const dateError = validatePreferredDate(customer.preferredDate, today);
  if (dateError) errors.preferredDate = dateError;

  const option = orderConfig.fulfilmentOptions.find(
    (candidate) => candidate.value === customer.fulfilment && candidate.enabled,
  );
  if (!option) {
    errors.fulfilment = "Please choose a fulfilment option.";
  } else if (option.requiresAddress && !customer.address.trim()) {
    errors.address = "Please enter a delivery address.";
  }

  if (customer.notes.length > 500) {
    errors.notes = "Notes must be 500 characters or fewer.";
  }

  return errors;
}

export function hasErrors(errors: CheckoutErrors): boolean {
  return Object.values(errors).some(Boolean);
}
