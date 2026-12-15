import { siteConfig } from "@/config/site";

export function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="scroll-mt-20 bg-chocolate px-4 py-20 text-ivory sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-champagne">About Us</p>
        <h2 id="about-heading" className="mt-3 font-display text-4xl sm:text-5xl">
          A Little Celebration in Every Box
        </h2>
        <p className="mt-6 leading-relaxed text-ivory/85">
          The Tiered Affair bakes festive treats with care, from fudgy brownies and soft cupcakes to
          creamy cheesecake dessert boxes, homemade biscuits and assorted chocolates. Every order is
          prepared in small batches and packed to be shared with the people you love.
        </p>
        <p className="mt-4 leading-relaxed text-ivory/85">{siteConfig.footerTagline}</p>
      </div>
    </section>
  );
}
