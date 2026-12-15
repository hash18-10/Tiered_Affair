"use client";

import Link from "next/link";
import { useMemo, useState, type FormEvent } from "react";
import { Check, Copy, ExternalLink, MessageCircle } from "lucide-react";
import { EmptyCart } from "@/components/EmptyCart";
import { orderConfig, contactConfig } from "@/config/site";
import { useCart } from "@/hooks/useCart";
import { describeMinimum, getCartSummary, getUnmetMinimums } from "@/lib/cart";
import { toIsoDate, validateCheckout, hasErrors } from "@/lib/validation";
import { buildOrderMessage, buildWhatsAppOrderUrl, buildWhatsAppContactUrl } from "@/lib/whatsapp";
import { formatPrice } from "@/lib/utils";
import type { CheckoutErrors, CustomerDetails } from "@/types";

const defaultFulfilment =
  orderConfig.fulfilmentOptions.find((option) => option.enabled)?.value ?? "pickup";

const initialCustomer: CustomerDetails = {
  name: "",
  phone: "",
  preferredDate: "",
  fulfilment: defaultFulfilment,
  address: "",
  notes: "",
};

const inputClass =
  "mt-1.5 w-full rounded-xl border border-champagne/70 bg-white px-4 py-2.5 text-chocolate placeholder:text-chocolate/40 focus:border-forest focus:outline-none focus:ring-2 focus:ring-forest/20 aria-[invalid=true]:border-burgundy";

export function CheckoutForm() {
  const { lines, isHydrated } = useCart();
  const [customer, setCustomer] = useState<CustomerDetails>(initialCustomer);
  const [errors, setErrors] = useState<CheckoutErrors>({});
  const [today] = useState(() => toIsoDate(new Date()));
  const [orderUrl, setOrderUrl] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const summary = useMemo(() => getCartSummary(lines), [lines]);
  const unmet = useMemo(() => getUnmetMinimums(lines), [lines]);
  const fulfilmentOption = orderConfig.fulfilmentOptions.find(
    (option) => option.value === customer.fulfilment,
  );
  const needsAddress = fulfilmentOption?.requiresAddress ?? false;

  if (!isHydrated) {
    return <p className="py-16 text-center text-chocolate/70">Loading your order…</p>;
  }

  if (lines.length === 0) {
    return <EmptyCart />;
  }

  const update = <K extends keyof CustomerDetails>(key: K, value: CustomerDetails[K]) => {
    setCustomer((previous) => ({ ...previous, [key]: value }));
    setErrors((previous) => ({ ...previous, [key]: undefined }));
    setOrderUrl(null);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateCheckout(customer, lines, today);
    setErrors(validationErrors);
    if (hasErrors(validationErrors)) {
      const firstInvalid = event.currentTarget.querySelector<HTMLElement>('[aria-invalid="true"]');
      firstInvalid?.focus();
      return;
    }

    const url = buildWhatsAppOrderUrl(buildOrderMessage(lines, customer));
    setOrderUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const copyMessage = async () => {
    if (!orderUrl) return;
    const message = buildOrderMessage(lines, customer);
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="grid gap-10 lg:grid-cols-5">
      <section aria-labelledby="order-summary" className="lg:order-2 lg:col-span-2">
        <h2 id="order-summary" className="font-display text-2xl text-forest">
          Order summary
        </h2>
        <ul className="mt-4 divide-y divide-champagne/30 rounded-2xl border border-champagne/40 bg-white/60 px-5">
          {summary.lines.map((line) => (
            <li key={`${line.product.id}-${line.packSize}`} className="flex items-start justify-between gap-4 py-3 text-sm">
              <span>
                <span className="font-medium text-forest">{line.product.name}</span>
                <span className="text-chocolate/70">
                  {" "}× {line.quantity}
                  {line.packSize > 1 && ` (box of ${line.packSize}, ${line.pieces} pcs)`}
                </span>
              </span>
              <span className="whitespace-nowrap text-burgundy">
                {line.lineTotal === null ? "On request" : formatPrice(line.lineTotal)}
              </span>
            </li>
          ))}
        </ul>
        <div className="mt-4 flex items-center justify-between px-1">
          <span className="font-medium text-forest">Subtotal</span>
          <span className="font-display text-xl text-burgundy">
            {summary.subtotal === null
              ? "Price on request"
              : `${formatPrice(summary.subtotal)}${summary.hasExtraCharges ? " + packaging" : ""}`}
          </span>
        </div>
        {unmet.length > 0 && (
          <div className="mt-4 rounded-lg border border-champagne/60 bg-ivory px-4 py-3 text-sm text-chocolate/80">
            <p className="font-medium text-forest">Minimum order not reached</p>
            <ul className="mt-1 list-disc pl-5 text-xs">
              {unmet.map((status) => (
                <li key={status.category.id}>
                  {status.category.name}: {describeMinimum(status.minimum)} needed
                </li>
              ))}
            </ul>
          </div>
        )}
        <p className="mt-3 px-1 text-xs text-chocolate/70">
          Prices and availability are confirmed by the bakery on WhatsApp.
        </p>
        <Link href="/#menu" className="mt-4 inline-block px-1 text-sm font-medium text-forest underline-offset-4 hover:underline">
          ← Edit items in the menu
        </Link>
      </section>

      <div className="lg:order-1 lg:col-span-3">
        <form onSubmit={handleSubmit} noValidate className="space-y-5" aria-describedby={errors.cart ? "cart-error" : undefined}>
          {errors.cart && (
            <p id="cart-error" role="alert" className="rounded-xl bg-burgundy/10 p-3 text-sm text-burgundy">
              {errors.cart}
            </p>
          )}

          <div>
            <label htmlFor="name" className="text-sm font-medium text-forest">
              Full name <span className="text-burgundy">*</span>
            </label>
            <input
              id="name"
              name="name"
              autoComplete="name"
              value={customer.name}
              onChange={(event) => update("name", event.target.value)}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "name-error" : undefined}
              className={inputClass}
            />
            <FieldError id="name-error" message={errors.name} />
          </div>

          <div>
            <label htmlFor="phone" className="text-sm font-medium text-forest">
              Mobile number (India) <span className="text-burgundy">*</span>
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder="e.g. 98765 43210"
              value={customer.phone}
              onChange={(event) => update("phone", event.target.value)}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? "phone-error" : undefined}
              className={inputClass}
            />
            <FieldError id="phone-error" message={errors.phone} />
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="preferredDate" className="text-sm font-medium text-forest">
                Preferred date <span className="text-burgundy">*</span>
              </label>
              <input
                id="preferredDate"
                name="preferredDate"
                type="date"
                min={today || undefined}
                value={customer.preferredDate}
                onChange={(event) => update("preferredDate", event.target.value)}
                aria-invalid={Boolean(errors.preferredDate)}
                aria-describedby={errors.preferredDate ? "preferredDate-error" : undefined}
                className={inputClass}
              />
              <FieldError id="preferredDate-error" message={errors.preferredDate} />
            </div>

            <div>
              <label htmlFor="fulfilment" className="text-sm font-medium text-forest">
                Fulfilment <span className="text-burgundy">*</span>
              </label>
              <select
                id="fulfilment"
                name="fulfilment"
                value={customer.fulfilment}
                onChange={(event) => update("fulfilment", event.target.value)}
                aria-invalid={Boolean(errors.fulfilment)}
                aria-describedby={errors.fulfilment ? "fulfilment-error" : undefined}
                className={inputClass}
              >
                {orderConfig.fulfilmentOptions
                  .filter((option) => option.enabled)
                  .map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
              </select>
              <FieldError id="fulfilment-error" message={errors.fulfilment} />
            </div>
          </div>

          {needsAddress && (
            <div>
              <label htmlFor="address" className="text-sm font-medium text-forest">
                Delivery address <span className="text-burgundy">*</span>
              </label>
              <textarea
                id="address"
                name="address"
                rows={3}
                autoComplete="street-address"
                value={customer.address}
                onChange={(event) => update("address", event.target.value)}
                aria-invalid={Boolean(errors.address)}
                aria-describedby={errors.address ? "address-error" : undefined}
                className={inputClass}
              />
              <FieldError id="address-error" message={errors.address} />
            </div>
          )}

          <div>
            <label htmlFor="notes" className="text-sm font-medium text-forest">
              Additional notes <span className="text-chocolate/60">(optional)</span>
            </label>
            <textarea
              id="notes"
              name="notes"
              rows={3}
              placeholder="Gift wrapping, allergies, flavour preferences…"
              value={customer.notes}
              onChange={(event) => update("notes", event.target.value)}
              aria-invalid={Boolean(errors.notes)}
              aria-describedby={errors.notes ? "notes-error" : undefined}
              className={inputClass}
            />
            <FieldError id="notes-error" message={errors.notes} />
          </div>

          <p className="text-xs leading-relaxed text-chocolate/70">
            Your details are used only to prepare this order. Nothing is stored on our website. When you
            submit, the order opens in WhatsApp, where you can review and send it.
          </p>

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-full bg-forest px-6 py-3.5 font-medium text-ivory transition-colors hover:bg-burgundy"
          >
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
            Send order on WhatsApp
          </button>
        </form>

        {orderUrl && (
          <div role="status" className="mt-8 rounded-2xl border border-champagne/60 bg-white/70 p-5">
            <p className="font-medium text-forest">WhatsApp did not open?</p>
            <p className="mt-1 text-sm text-chocolate/80">
              Use one of the options below to send your order to {contactConfig.whatsappDisplay}.
            </p>
            <div className="mt-4 flex flex-col gap-2 sm:flex-row">
              <a
                href={orderUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-forest px-4 py-2 text-sm font-medium text-ivory hover:bg-burgundy"
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                Open WhatsApp order
              </a>
              <button
                type="button"
                onClick={copyMessage}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-forest px-4 py-2 text-sm font-medium text-forest hover:bg-forest/5"
              >
                {copied ? <Check className="h-4 w-4" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
                {copied ? "Message copied" : "Copy order message"}
              </button>
              <a
                href={buildWhatsAppContactUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-champagne px-4 py-2 text-sm font-medium text-chocolate hover:bg-champagne/10"
              >
                Message us directly
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-1.5 text-sm text-burgundy">
      {message}
    </p>
  );
}
