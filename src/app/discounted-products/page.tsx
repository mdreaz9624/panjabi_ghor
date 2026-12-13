import type { Metadata } from "next";
import ProductGrid from "@/components/shop/ProductGrid";
import PageShell from "@/components/ui/PageShell";
import { getProducts } from "@/lib/products";

export const metadata: Metadata = { title: "Discounted Products" };
export const revalidate = 60;

export default async function Page() {
  const products = await getProducts({ discounted: true });
  return (
    <PageShell title="Discounted Products" subtitle="Great pieces at special prices.">
      <ProductGrid products={products} empty="Nothing here yet. Please check back soon." />
    </PageShell>
  );
}
