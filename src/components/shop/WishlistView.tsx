"use client";

import Link from "next/link";
import ProductGrid from "./ProductGrid";
import { useCart } from "@/lib/cart";
import type { Product } from "@/lib/types";

export default function WishlistView({ all }: { all: Product[] }) {
  const { wishlist, ready } = useCart();
  const items = all.filter((p) => wishlist.includes(p.slug));
  if (ready && !items.length)
    return (
      <div className="pg-card p-10 text-center">
        <p className="text-lg font-semibold">Your wishlist is empty</p>
        <p className="mt-1 text-pg-muted">Tap the heart on any product to save it here.</p>
        <Link href="/shop" className="pg-btn pg-btn-green mt-6">Browse products</Link>
      </div>
    );
  return <ProductGrid products={items} />;
}
