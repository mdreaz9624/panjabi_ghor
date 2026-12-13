import type { Product } from "@/lib/types";
import ProductCard from "./ProductCard";

export default function ProductGrid({ products, empty = "No products found." }: { products: Product[]; empty?: string }) {
  if (!products.length) return <p className="rounded-2xl border border-dashed border-pg-line p-10 text-center text-pg-muted">{empty}</p>;
  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
      {products.map((p, i) => <ProductCard key={p.slug} p={p} priority={i < 2} />)}
    </div>
  );
}
