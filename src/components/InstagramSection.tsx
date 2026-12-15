import { InstagramIcon } from "@/components/Icons";
import { contactConfig } from "@/config/site";

export function InstagramSection() {
  return (
    <section aria-labelledby="instagram-heading" className="px-4 py-20 text-center sm:px-6 lg:px-8">
      <div className="mx-auto max-w-2xl">
        <InstagramIcon className="mx-auto h-10 w-10 text-burgundy" />
        <h2 id="instagram-heading" className="mt-4 font-display text-3xl text-forest sm:text-4xl">
          Follow Our Sweet Journey
        </h2>
        <p className="mt-3 text-chocolate/80">
          See new creations, festive highlights and behind-the-scenes moments on Instagram.
        </p>
        <a
          href={contactConfig.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center gap-2 rounded-full border border-forest px-6 py-2.5 font-medium text-forest transition-colors hover:bg-forest hover:text-ivory"
        >
          {contactConfig.instagramHandle}
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      </div>
    </section>
  );
}
