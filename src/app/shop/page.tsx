import type { Metadata } from "next";
import Link from "next/link";
import ProductGrid from "@/components/shop/ProductGrid";
import PageShell from "@/components/ui/PageShell";
import { getProducts, type ProductFilter } from "@/lib/products";
import { CATEGORIES } from "@/lib/site";

export const metadata: Metadata = { title: "Shop" };
export const revalidate = 60;

type SP = { category?: string; q?: string; sort?: string };

export default async function Shop({ searchParams }: { searchParams: Promise<SP> }) {
  const sp = await searchParams;
  const sort = (["newest", "price-asc", "price-desc"].includes(sp.sort ?? "") ? sp.sort : "newest") as ProductFilter["sort"];
  const products = await getProducts({ category: sp.category, q: sp.q, sort });
  const qs = (o: Partial<SP>) => {
    const p = new URLSearchParams();
    const m = { ...sp, ...o };
    Object.entries(m).forEach(([k, v]) => v && p.set(k, v));
    const s = p.toString();
    return s ? `/shop?${s}` : "/shop";
  };
  const chip = (active: boolean) => `rounded-full border px-4 py-2 text-sm font-medium transition ${active ? "bg-pg-green border-transparent text-white" : "border-pg-line bg-white hover:border-pg-green-600"}`;

  return (
    <PageShell title={sp.q ? `Results for “${sp.q}”` : "Shop"} subtitle={`${products.length} product${products.length === 1 ? "" : "s"}`}>
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
          <Link href={qs({ category: undefined })} className={chip(!sp.category)}>All</Link>
          {CATEGORIES.map((c) => <Link key={c.slug} href={qs({ category: c.slug })} className={`${chip(sp.category === c.slug)} whitespace-nowrap`}>{c.label}</Link>)}
        </div>
        <div className="flex items-center gap-2 text-sm">
          <span className="text-pg-muted">Sort:</span>
          {[["newest", "Newest"], ["price-asc", "Price ↑"], ["price-desc", "Price ↓"]].map(([v, l]) => (
            <Link key={v} href={qs({ sort: v })} className={chip(sort === v)}>{l}</Link>
          ))}
        </div>
      </div>
      <ProductGrid products={products} empty="No products match your search. Try another category or keyword." />
    </PageShell>
  );
}
