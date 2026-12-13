

import { db, hasDb } from "./mongodb";
import { SEED_PRODUCTS } from "./seed-data";
import type { Category, Product } from "./types";

export type ProductFilter = {
  category?: string;
  q?: string;
  featured?: boolean;
  isNew?: boolean;
  discounted?: boolean;
  sort?: "newest" | "price-asc" | "price-desc";
  limit?: number;
};

/** Older documents may have no code yet: derive a stable one from the slug. */
const withCode = (p: Product): Product => ({ ...p, code: p.code ?? `PG-${p.slug.replace(/[^a-z0-9]/gi, "").slice(0, 5).toUpperCase()}` });

/** Reads every product. The catalogue is small, so we filter in memory.
 *  Falls back to demo data if MongoDB is not configured, unreachable, or empty. */
async function loadAll(): Promise<Product[]> {
  if (hasDb) {
    try {
      const docs = await db.collection("products").find({}, { projection: { _id: 0 } }).toArray();
      if (docs.length) return (docs as unknown as Product[]).map(withCode);
    } catch (e) {
      console.error("[products] MongoDB unavailable, using demo data:", (e as Error).message);
    }
  }
  return SEED_PRODUCTS;
}

export async function getProducts(f: ProductFilter = {}): Promise<Product[]> {
  let list = await loadAll();
  if (f.category) list = list.filter((p) => p.category === (f.category as Category));
  if (f.featured) list = list.filter((p) => p.featured);
  if (f.isNew) list = list.filter((p) => p.isNew);
  if (f.discounted) list = list.filter((p) => p.oldPrice && p.oldPrice > p.price);
  if (f.q) {
    const q = f.q.toLowerCase();
    list = list.filter((p) => `${p.name} ${p.category} ${p.fabric}`.toLowerCase().includes(q));
  }
  const sort = f.sort ?? "newest";
  list = [...list].sort((a, b) =>
    sort === "price-asc" ? a.price - b.price : sort === "price-desc" ? b.price - a.price : b.createdAt.localeCompare(a.createdAt),
  );
  return f.limit ? list.slice(0, f.limit) : list;
}

export async function getProduct(slug: string): Promise<Product | null> {
  const all = await loadAll();
  return all.find((p) => p.slug === slug) ?? null;
}