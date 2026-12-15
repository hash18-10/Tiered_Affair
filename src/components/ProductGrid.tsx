import { ProductCard } from "@/components/ProductCard";
import { categories, products } from "@/data/products";
import type { CategoryId, Product } from "@/types";

interface ProductGridProps {
  /** When set, only that category is shown and no category headings appear. */
  category?: CategoryId;
}

export function ProductGrid({ category }: ProductGridProps) {
  if (category) {
    const items = products.filter((product) => product.category === category);
    return <Grid items={items} />;
  }

  return (
    <div className="space-y-14">
      {categories.map((cat) => {
        const items = products.filter((product) => product.category === cat.id);
        if (items.length === 0) return null;
        return (
          <section key={cat.id} aria-labelledby={`category-${cat.id}`}>
            <header className="mb-6 text-center">
              <p className="text-xs uppercase tracking-[0.3em] text-champagne">
                Category {cat.number}
              </p>
              <h3 id={`category-${cat.id}`} className="font-display text-2xl text-forest sm:text-3xl">
                {cat.name}
              </h3>
              <p className="mx-auto mt-2 max-w-xl text-sm text-chocolate/75">{cat.description}</p>
            </header>
            <Grid items={items} />
          </section>
        );
      })}
    </div>
  );
}

function Grid({ items }: { items: Product[] }) {
  return (
    <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {items.map((product, index) => (
        <li key={product.id}>
          <ProductCard product={product} priority={index < 2} />
        </li>
      ))}
    </ul>
  );
}
