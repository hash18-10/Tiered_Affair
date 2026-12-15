import { MessageCircle } from "lucide-react";
import { buildWhatsAppContactUrl } from "@/lib/whatsapp";

export function WhatsAppButton() {
  return (
    <a
      href={buildWhatsAppContactUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with The Tiered Affair on WhatsApp (opens in a new tab)"
      className="fixed bottom-4 left-4 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-forest text-ivory shadow-soft transition-colors hover:bg-burgundy sm:h-14 sm:w-14"
    >
      <MessageCircle className="h-6 w-6" aria-hidden="true" />
    </a>
  );
}
