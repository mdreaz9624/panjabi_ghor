

"use client";

import Image from "next/image";
import Link from "next/link";
import PageShell from "@/components/ui/PageShell";
import { useCart } from "@/lib/cart";
import { SITE } from "@/lib/site";
import { taka } from "@/lib/utils";

export default function CartPage() {
  const { lines, subtotal, setQty, remove, ready } = useCart();

  if (ready && lines.length === 0) {
    return (
      <PageShell title="Your Cart" narrow>
        <div className="pg-card p-10 text-center">
          <p className="text-lg font-semibold">Your cart is empty</p>
          <p className="mt-1 text-pg-muted">Add something you love and it will show up here.</p>
          <Link href="/shop" className="pg-btn pg-btn-green mt-6">Continue shopping</Link>
        </div>
      </PageShell>
    );
  }

  return (
    <PageShell title="Your Cart">
      <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
        <ul className="space-y-4">
          {lines.map((l) => (
            <li key={`${l.slug}-${l.size}`} className="pg-card flex gap-4 p-3 sm:p-4">
              <Link href={`/product/${l.slug}`} className="relative h-28 w-24 shrink-0 overflow-hidden rounded-xl bg-pg-green-50 sm:h-32 sm:w-28">
                <Image src={l.image} alt={l.name} fill sizes="112px" className="object-cover" />
              </Link>
              <div className="flex min-w-0 flex-1 flex-col">
                <Link href={`/product/${l.slug}`} className="line-clamp-2 font-semibold hover:text-pg-green-700">{l.name}</Link>
                <p className="text-sm text-pg-muted">Code: <span className="font-semibold text-pg-ink">{l.code ?? "-"}</span> · Size: {l.size}</p>
                <p className="mt-1 font-bold text-pg-green-700">{taka(l.price)}</p>
                <div className="mt-auto flex items-center justify-between pt-2">
                  <div className="inline-flex items-center rounded-xl border border-pg-line">
                    <button className="h-10 w-10" onClick={() => setQty(l.slug, l.size, l.qty - 1)} aria-label="Decrease">−</button>
                    <span className="w-8 text-center text-sm font-semibold">{l.qty}</span>
                    <button className="h-10 w-10" onClick={() => setQty(l.slug, l.size, l.qty + 1)} aria-label="Increase">+</button>
                  </div>
                  <button onClick={() => remove(l.slug, l.size)} className="text-sm font-medium text-pg-red-600 hover:underline">Remove</button>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <aside className="pg-card h-fit space-y-3 p-5 lg:sticky lg:top-40">
          <h2 className="font-display text-xl font-bold">Order summary</h2>
          <div className="flex justify-between text-sm"><span className="text-pg-muted">Subtotal</span><span className="font-semibold">{taka(subtotal)}</span></div>
          <p className="text-xs text-pg-muted">Delivery {taka(SITE.shipping.dhaka)} inside Dhaka, {taka(SITE.shipping.outside)} outside. Free above {taka(SITE.shipping.freeAbove)}.</p>
          <Link href="/track-order" className="pg-btn pg-btn-red w-full">Order Now</Link>
          <Link href="/shop" className="block text-center text-sm font-medium text-pg-green-700 hover:underline">Continue shopping</Link>
        </aside>
      </div>
    </PageShell>
  );
}