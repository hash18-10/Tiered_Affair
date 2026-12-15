import { MessageCircle, Phone } from "lucide-react";
import { InstagramIcon } from "@/components/Icons";
import { contactConfig } from "@/config/site";
import { buildWhatsAppContactUrl } from "@/lib/whatsapp";

export function ContactSection() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="scroll-mt-20 bg-champagne/15 px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-burgundy">Contact</p>
        <h2 id="contact-heading" className="mt-3 font-display text-4xl text-forest sm:text-5xl">
          Let&apos;s Plan Your Order
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-chocolate/80">
          Questions about flavours, quantities or pickup? Reach out on WhatsApp or Instagram.
        </p>

        <ul className="mt-10 grid gap-4 sm:grid-cols-3">
          <li>
            <a
              href={buildWhatsAppContactUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-full flex-col items-center gap-2 rounded-2xl border border-champagne/50 bg-ivory p-6 transition-colors hover:border-forest"
            >
              <MessageCircle className="h-6 w-6 text-forest" aria-hidden="true" />
              <span className="font-medium text-forest">WhatsApp</span>
              <span className="text-sm text-chocolate/75">{contactConfig.whatsappDisplay}</span>
            </a>
          </li>
          <li>
            <a
              href={`tel:+${contactConfig.whatsappNumber}`}
              className="flex h-full flex-col items-center gap-2 rounded-2xl border border-champagne/50 bg-ivory p-6 transition-colors hover:border-forest"
            >
              <Phone className="h-6 w-6 text-forest" aria-hidden="true" />
              <span className="font-medium text-forest">Call</span>
              <span className="text-sm text-chocolate/75">{contactConfig.whatsappDisplay}</span>
            </a>
          </li>
          <li>
            <a
              href={contactConfig.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-full flex-col items-center gap-2 rounded-2xl border border-champagne/50 bg-ivory p-6 transition-colors hover:border-forest"
            >
              <InstagramIcon className="h-6 w-6 text-forest" />
              <span className="font-medium text-forest">Instagram</span>
              <span className="text-sm text-chocolate/75">{contactConfig.instagramHandle}</span>
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
