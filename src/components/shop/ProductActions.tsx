

"use client";

import { Button } from "@heroui/react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useCart } from "@/lib/cart";
import { whatsappLink } from "@/lib/site";
import type { Product } from "@/lib/types";
import WishButton from "./WishButton";

export default function ProductActions({ p }: { p: Product }) {
  const router = useRouter();
  const { add } = useCart();
  const [size, setSize] = useState(p.sizes[0] ?? "");
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const out = p.stock === 0;

  const addToCart = () => {
    add(p, size, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="mt-6 space-y-5">
      <fieldset>
        <legend className="pg-label">Size</legend>
        <div className="flex flex-wrap gap-2">
          {p.sizes.map((s) => (
            <button key={s} type="button" onClick={() => setSize(s)} aria-pressed={size === s}
              className={`min-h-11 min-w-12 rounded-xl border px-4 text-sm font-semibold transition ${size === s ? "bg-pg-green border-transparent text-white" : "border-pg-line bg-white hover:border-pg-green-600"}`}>{s}</button>
          ))}
        </div>
      </fieldset>

      <div>
        <span className="pg-label">Quantity</span>
        <div className="inline-flex items-center rounded-xl border border-pg-line bg-white">
          <button type="button" className="h-11 w-11 text-lg" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease">−</button>
          <span className="w-10 text-center font-semibold" aria-live="polite">{qty}</span>
          <button type="button" className="h-11 w-11 text-lg" onClick={() => setQty((q) => Math.min(Math.min(20, p.stock || 20), q + 1))} aria-label="Increase">+</button>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <Button onPress={addToCart} isDisabled={out} className="pg-btn pg-btn-green flex-1 sm:flex-none">{out ? "Out of stock" : added ? "Added ✓" : "Add to cart"}</Button>
        <Button onPress={() => { add(p, size, qty); router.push("/track-order"); }} isDisabled={out} className="pg-btn pg-btn-red flex-1 sm:flex-none">Order Now</Button>
        <WishButton slug={p.slug} className="border border-pg-line" />
      </div>

      <a href={whatsappLink(`Hi, I am interested in "${p.name}" (size ${size}).`)} target="_blank" rel="noopener noreferrer" className="inline-block text-sm font-semibold text-pg-green-700 underline-offset-4 hover:underline">
        Ask about this product on WhatsApp →
      </a>
    </div>
  );
}