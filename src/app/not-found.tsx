import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-6 py-20 text-center">
      <p className="text-xs uppercase tracking-[0.3em] text-champagne">Error 404</p>
      <h1 className="mt-3 font-display text-4xl text-forest">This page is out of the box</h1>
      <p className="mt-4 text-chocolate/80">The page you are looking for does not exist or has moved.</p>
      <Link
        href="/#menu"
        className="mt-8 rounded-full bg-forest px-6 py-3 font-medium text-ivory transition-colors hover:bg-burgundy"
      >
        Back to the menu
      </Link>
    </section>
  );
}
