import type { Metadata } from "next";
import PageShell from "@/components/ui/PageShell";
import WishlistView from "@/components/shop/WishlistView";
import { getProducts } from "@/lib/products";

export const metadata: Metadata = { title: "Wishlist" };
export const revalidate = 60;

export default async function Wishlist() {
  return (
    <PageShell title="My Wishlist" subtitle="Products you saved on this device.">
      <WishlistView all={await getProducts()} />
    </PageShell>
  );
}
