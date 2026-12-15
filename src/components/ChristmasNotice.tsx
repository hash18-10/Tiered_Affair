import { Sparkles } from "lucide-react";
import { christmasCakeNotice } from "@/data/products";

export function ChristmasNotice() {
  return (
    <aside className="mx-auto flex max-w-2xl items-start gap-3 rounded-2xl border border-burgundy/25 bg-burgundy/5 p-5 text-sm leading-relaxed text-chocolate">
      <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-burgundy" aria-hidden="true" />
      <p>{christmasCakeNotice}</p>
    </aside>
  );
}
