import Link from "next/link";
import { ArrowDown, Gift } from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildWhatsAppContactUrl } from "@/lib/whatsapp";

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-forest text-ivory"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_25%_15%,rgba(184,149,90,0.22),transparent_45%),radial-gradient(circle_at_80%_85%,rgba(107,43,55,0.30),transparent_50%)]"
      />
      <div className="relative mx-auto flex min-h-[82vh] max-w-4xl flex-col items-center justify-center px-6 py-28 text-center">
        <span aria-hidden="true" className="mb-8 h-px w-16 bg-champagne" />
        <p className="mb-6 flex items-center gap-2 text-[0.7rem] uppercase tracking-[0.4em] text-champagne">
          <Gift className="h-3.5 w-3.5" aria-hidden="true" />
          {siteConfig.collectionName}
        </p>
        <h1 id="hero-heading" className="font-display text-5xl font-normal leading-[1.1] sm:text-6xl lg:text-7xl">
          The Tiered Affair
        </h1>
        <p className="mt-7 max-w-xl text-base leading-relaxed text-ivory/80 sm:text-lg">
          Handcrafted brownies, cupcakes, cheesecake dessert boxes, biscuits and chocolates, made
          for gifting, sharing and celebrating the season.
        </p>
        <p className="mt-5 font-display text-base italic tracking-wide text-champagne">{siteConfig.tagline}</p>

        <div className="mt-12 flex flex-col gap-4 sm:flex-row">
          <Link
            href="/#menu"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-champagne px-8 py-3 text-sm font-medium tracking-wide text-forest transition-colors hover:bg-ivory"
          >
            Explore the Menu
            <ArrowDown className="h-4 w-4" aria-hidden="true" />
          </Link>
          <a
            href={buildWhatsAppContactUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-full border border-champagne/60 px-8 py-3 text-sm font-medium tracking-wide text-ivory transition-colors hover:border-champagne hover:text-champagne"
          >
            Order on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
