import Link from "next/link";
import { contactConfig, navigationLinks, siteConfig } from "@/config/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-champagne/40 bg-forest text-ivory">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-3 lg:px-8">
        <div>
          <p className="font-display text-2xl">The Tiered Affair</p>
          <p className="mt-3 text-sm text-ivory/80">{siteConfig.footerTagline}</p>
        </div>

        <nav aria-label="Footer navigation">
          <p className="text-xs uppercase tracking-[0.25em] text-champagne">Explore</p>
          <ul className="mt-3 space-y-2 text-sm">
            {navigationLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-champagne">
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/checkout" className="hover:text-champagne">
                Checkout
              </Link>
            </li>
          </ul>
        </nav>

        <div className="text-sm">
          <p className="text-xs uppercase tracking-[0.25em] text-champagne">Connect</p>
          <ul className="mt-3 space-y-2">
            <li>
              <a href={`https://wa.me/${contactConfig.whatsappNumber}`} target="_blank" rel="noopener noreferrer" className="hover:text-champagne">
                WhatsApp {contactConfig.whatsappDisplay}
              </a>
            </li>
            <li>
              <a href={contactConfig.instagramUrl} target="_blank" rel="noopener noreferrer" className="hover:text-champagne">
                Instagram {contactConfig.instagramHandle}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-ivory/10 px-4 py-4 text-center text-xs text-ivory/70">
        © {year} {siteConfig.name}. All rights reserved.
      </div>
    </footer>
  );
}
