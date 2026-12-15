import { CheckoutForm } from "@/components/CheckoutForm";

export default function CheckoutPage() {
  return (
    <section aria-labelledby="checkout-heading" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <header className="mb-10 text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-champagne">Checkout</p>
        <h1 id="checkout-heading" className="mt-3 font-display text-4xl text-forest sm:text-5xl">
          Complete Your Order
        </h1>
      </header>
      <CheckoutForm />
    </section>
  );
}
