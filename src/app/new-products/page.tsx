import type { Metadata } from "next";
import ProductGrid from "@/components/shop/ProductGrid";
import PageShell from "@/components/ui/PageShell";
import { getProducts } from "@/lib/products";

export const metadata: Metadata = { title: "New Arrivals" };
export const revalidate = 60;

export default async function Page() {
  const products = await getProducts({ isNew: true });
  return (
    <PageShell title="New Arrivals" subtitle="Fresh styles added recently.">
      <ProductGrid products={products} empty="Nothing here yet. Please check back soon." />
    </PageShell>
  );
}
