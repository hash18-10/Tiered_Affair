# The Tiered Affair

A premium Christmas storefront for The Tiered Affair bakery. Customers browse the menu, build a cart, and send their order over WhatsApp. There is no backend, database, or environment variable.

## Stack

- Next.js 16 (App Router, static output), TypeScript, Tailwind CSS v4
- Framer Motion, Lucide icons
- Cart state in React Context, persisted to `localStorage` (product IDs and quantities only)
- Checkout through WhatsApp `wa.me` links
- Vitest + Testing Library for unit tests

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npx tsc --noEmit
npm test
npm run build
npm start
```

## Where to edit content

| What | File |
| --- | --- |
| WhatsApp number, Instagram URL, site URL, fulfilment options, max quantity per item | `src/config/site.ts` |
| Categories, products, descriptions, availability, prices, Christmas notice | `src/data/products.ts` |
| Product images | `public/images/products/<product-id>.svg` |
| Brand colours and fonts | `src/app/globals.css` and `src/app/layout.tsx` |

### Prices and availability

Every product currently has `price: null`, so the site shows "Price on request" and the cart shows no subtotal. Set a number in `products.ts` once prices are confirmed. Set `available: false` to hide ordering for an item without removing it from the menu.

### Delivery

Delivery is disabled. To enable it, set `enabled: true` on the `delivery` entry in `orderConfig.fulfilmentOptions` in `src/config/site.ts`. Checkout then requires a delivery address.

### WhatsApp number

Change `contactConfig.whatsappNumber` in `src/config/site.ts`. Use digits only, including the country code, for example `919003424624`.

## Deploying to Vercel

1. Push the repository to GitHub.
2. In Vercel, choose **Add New > Project** and import the repository.
3. Keep the detected Next.js settings and deploy. No environment variables are needed.
4. Update `siteUrl` in `src/config/site.ts` to your production domain. It drives the canonical URL, Open Graph tags, and sitemap.
5. To use a custom domain, add it under **Project > Settings > Domains**, then redeploy.

## Notes

- `/checkout` is excluded from search indexing (`noindex` and `robots.txt`).
- Checkout does not record an order or claim that one was placed. Customers send the prepared message on WhatsApp, and the bakery confirms availability and final price.
- Product images are labelled SVG placeholders. Replace them with real photography using the same file names.
