"use client";

import { useCart } from "@/lib/cart";

export default function WishButton({ slug, className = "" }: { slug: string; className?: string }) {
  const { wishlist, toggleWish } = useCart();
  const on = wishlist.includes(slug);
  return (
    <button type="button" onClick={() => toggleWish(slug)} aria-pressed={on} aria-label={on ? "Remove from wishlist" : "Add to wishlist"}
      className={`grid h-9 w-9 place-items-center rounded-full bg-white/90 shadow transition hover:scale-110 ${className}`}>
      <svg viewBox="0 0 24 24" className={`h-5 w-5 ${on ? "text-pg-red-600" : "text-pg-ink/70"}`} fill={on ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.8" aria-hidden>
        <path d="M12 21s-7-4.6-9.3-9A5.4 5.4 0 0 1 12 6a5.4 5.4 0 0 1 9.3 6c-2.3 4.4-9.3 9-9.3 9z" />
      </svg>
    </button>
  );
}
